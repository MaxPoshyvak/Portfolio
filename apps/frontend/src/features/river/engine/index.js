import { drawBank } from './bank';
import { makeMeter } from './meter';
import { makeSpray } from './spray';
import { put } from './dom';
import { makeFloat } from './floats';
import { glKit, tintOf } from './gl';
import { makeFold } from './fold';
import { makePost } from './envelopes';
import { liteShader, RIPPLE_FS, SCENE_FS, SCREEN_VS } from './shaders';

/** Colours of the shader at the top and at the bottom of the screen, by the time of day. */
const SKY = [
    [3, 10, 14],
    [5, 27, 38],
    [77, 135, 156],
    [133, 196, 219],
];
const DEEP = [
    [2, 9, 12],
    [4, 27, 35],
    [53, 110, 129],
    [101, 169, 190],
];
const STRAIGHT_DOWN = [4, 20, 27];

/**
 * The river: one WebGL picture behind the page, driven by the scroll position. React renders the texts and
 * the forms, this moves them. Everything it adds to the page is removed by `destroy`.
 *
 * @param {HTMLElement} root
 * @param {{
 *   start: string,
 *   skills: { key: string, big: string, names: string[] }[],
 *   text: () => { name: string[], fold: string, categories: Record<string, string>, unfold: (name: string, group: string) => string },
 *   onNote: (open: boolean) => void,
 *   onSection: (id: string) => void,
 * }} options `text` is read again after a language change.
 */
export function createRiver(root, { start, skills, text, onNote, onSection }) {
    const ac = new AbortController(),
        { signal } = ac,
        on = (target, type, fn, options) => target.addEventListener(type, fn, { signal, ...options });
    const $ = (s, r = root) => r.querySelector(s),
        $$ = (s, r = root) => [...r.querySelectorAll(s)];
    const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
        mix = (a, b, t) => a + (b - a) * t,
        smooth = (a, b, x) => {
            x = clamp((x - a) / (b - a));
            return x * x * (3 - 2 * x);
        };
    const calmMQ = matchMedia('(prefers-reduced-motion:reduce)'),
        FONT = getComputedStyle(root).fontFamily,
        layers = [];
    // A phone gets a lighter picture: fewer waves in the shader, smaller textures, rest while nothing moves.
    const coarse = matchMedia('(pointer: coarse)').matches,
        lite = coarse || innerWidth < 760;
    root.classList.toggle('touch', lite);
    const layer = (name, behind) => {
        const c = document.createElement('canvas');
        c.className = name;
        c.setAttribute('aria-hidden', 'true');
        if (behind) {
            // Safari paints a flat strip over a fixed element that touches the edge of the screen, unless the element
            // itself is hidden. So the box is hidden and the picture in it is not, see .scene and .ground.
            const box = Object.assign(document.createElement('div'), { className: 'scene' }),
                ground = Object.assign(document.createElement('div'), { className: 'ground' });
            box.append(c);
            root.prepend(ground, box);
            layers.push(ground, box);
        } else {
            const box = Object.assign(document.createElement('div'), { className: `scene front ${name}-box` });
            box.append(c);
            root.append(box);
            layers.push(box);
        }
        return c;
    };

    /* ---------- state ---------- */
    let W = 1,
        H = 1,
        below = 0, // how much higher the viewport gets when the browser folds its bars
        wl = 1,
        dpr = 1,
        quality = 1,
        calm = calmMQ.matches,
        scrollV = 0,
        lastY = scrollY;
    on(calmMQ, 'change', () => (calm = calmMQ.matches));
    const secs = $$('section').map((el) => ({
        el,
        id: el.dataset.id,
        st: $('.stage', el),
        t: +el.dataset.t,
        obj: el.dataset.obj || '',
        cover: el.dataset.cover,
        r: 0,
        pane: $('.pane', el),
    }));
    const works = secs.filter((s) => s.id === 'project');
    works.forEach((s, i) => (s.i = i));
    const drops = [],
        drop = (x, y, r, s) => {
            if (drops.length < 40) drops.push([x, y, r, s]);
        }; // x px, y px below the waterline
    const mouse = { x: -1e4, y: -1e4, tx: 0, ty: 0, v: 0, lx: 0, ly: 0 };
    let FL = null,
        PO = null,
        OR = null,
        wv = 1,
        tilt = 0; // wv: where the simulated water starts on screen (0 when we look straight down)
    const CAM = { f: 900, p0: 0, p: 0 };

    /* ---------- water (WebGL2) ---------- */
    const cv = layer('water', 1),
        gl = cv.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
    const { build, tex } = glKit(gl);
    let G = null;
    const T = {};
    function initGL() {
        const float = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float');
        G = {
            sim: build(SCREEN_VS, RIPPLE_FS),
            main: build(SCREEN_VS, lite ? liteShader(SCENE_FS) : SCENE_FS),
            float,
            f: [],
            i: 0,
        };
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3, 0, 0, 0, 0, 0, 0]), gl.STATIC_DRAW);
        gl.enableVertexAttribArray(0);
        gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
        const pc = document.createElement('canvas');
        pc.width = 460;
        pc.height = 430;
        const px = pc.getContext('2d');
        px.fillStyle = '#fdfefc';
        px.fillRect(0, 0, 460, 430);
        px.fillStyle = '#9fb6bd';
        for (const y of [95, 170, 290]) px.fillRect(30, y, 400, 2);
        px.fillStyle = '#0b2029';
        px.fillRect(30, 345, 190, 52);
        T.paper = tex(pc);
        T.none = tex(Object.assign(document.createElement('canvas'), { width: 2, height: 2 }));
        T.bank = tex(drawBank());
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT);
        if (!lite) secs.forEach(loadCover);
    }
    /** Decodes the picture before it goes to the graphics card, so the scroll does not wait for it. */
    function loadCover(s) {
        if (!s?.cover || s.asked) return;
        s.asked = true;
        const im = new Image();
        im.crossOrigin = 'anonymous';
        im.src = lite ? s.cover.replace('w_1600', 'w_900') : s.cover;
        im.decode()
            // a bitmap goes to the graphics card at once, an element would be decoded again in the middle of a scroll
            .then(() => (lite ? createImageBitmap(im, { premultiplyAlpha: 'none' }).catch(() => im) : im))
            .then(
                (picture) => {
                    if (signal.aborted) return;
                    T[s.obj] = tex(picture);
                    s.tint = tintOf(im);
                    stir();
                },
                () => {},
            );
    }
    function simTargets() {
        // grid is finer in depth, so round ripples look flattened by perspective
        for (const f of G.f) {
            gl.deleteTexture(f.t);
            gl.deleteFramebuffer(f.b);
        }
        G.f = [];
        if (!G.float) return;
        const cell = Math.max(W / 300, 2.7);
        G.nx = Math.round(W / cell);
        G.ny = Math.min(420, Math.round(((H - wl) * 2.9) / cell));
        for (let i = 0; i < 2; i++) {
            const t = gl.createTexture();
            gl.bindTexture(gl.TEXTURE_2D, t);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, G.nx, G.ny, 0, gl.RGBA, gl.HALF_FLOAT, null);
            for (const f of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER])
                gl.texParameteri(gl.TEXTURE_2D, f, gl.LINEAR);
            for (const w of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
                gl.texParameteri(gl.TEXTURE_2D, w, gl.CLAMP_TO_EDGE);
            const b = gl.createFramebuffer();
            gl.bindFramebuffer(gl.FRAMEBUFFER, b);
            gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
            if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
                G.float = null;
                G.f = [];
                break;
            }
            gl.clearColor(0, 0, 0, 1);
            gl.clear(gl.COLOR_BUFFER_BIT);
            G.f.push({ t, b });
        }
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }
    let nameBox = { w: 1, h: 1 },
        sheetBox = { l: 0, w: 1, h: 1 },
        boatW = 62,
        docH = 1;
    function drawName() {
        const lines = text().name,
            c = document.createElement('canvas'),
            x = c.getContext('2d'),
            font = (s) => `700 ${s}px ${FONT}`,
            room = W - 2 * Math.max(W * 0.04, 18),
            k = Math.min(devicePixelRatio || 1, 2);
        x.letterSpacing = '-0.05em';
        x.font = font(100);
        const long = Math.max(...lines.map((l) => x.measureText(l).width));
        let s = Math.min((100 * room) / long, (wl - (W < 760 ? 80 : 74)) / (lines.length * 0.8));
        const lh = s * 0.8;
        c.width = Math.ceil(room * k);
        c.height = Math.ceil((lh * (lines.length - 1) + s * 0.8) * k);
        x.scale(k, k);
        x.letterSpacing = `${-0.05 * s}px`;
        x.font = font(s);
        x.textBaseline = 'alphabetic';
        x.fillStyle = '#fff';
        lines.forEach((l, i) => x.fillText(l, -s * 0.05, s * 0.77 + lh * i));
        if (T.name) gl.deleteTexture(T.name.t);
        T.name = tex(c);
        nameBox = { w: c.width / k, h: c.height / k };
    }
    function rect(k, i) {
        // object size on screen
        if (k === 'paper') {
            const { l, w, h } = sheetBox,
                q = W < 760 ? 1 : Math.min(1, (wl - 70) / h);
            put(sheet, '--k', q);
            return { x: l + w * (1 - q / 2), w: w * q, h: W < 760 || sheet.style.visibility ? 1 : h * q, d: 4 };
        }
        if (k === 'name')
            return { x: Math.max(W * 0.04, 18) + nameBox.w / 2, w: nameBox.w, h: nameBox.h, d: nameBox.h * 0.03 };
        const m = W < 760,
            im = T[k] || { w: 15, h: 8.2 },
            ar = im.w / im.h;
        let h = Math.min(wl - (m ? 84 : 92), k === 'me' ? 460 : 9e3),
            w = h * ar;
        const mx = m ? W - 36 : Math.min(W * 0.68, 1120);
        if (w > mx) {
            w = mx;
            h = w / ar;
        }
        if (k === 'me') {
            return { x: m ? W / 2 : W - Math.max(W * 0.07, 18) - w / 2, w, h, d: 6 };
        }
        return { x: m ? W / 2 : W * (i % 2 ? 0.6 : 0.4), w, h, d: 6 };
    }

    /* ---------- layout ---------- */
    function resize() {
        const nw = innerWidth,
            nh = innerHeight,
            keep = G && nw === W && Math.abs(nh - H) < 130 && (W < 760 || coarse); // phone toolbars must not reset the water
        if (keep) return;
        W = nw;
        H = nh;
        wl = Math.round(H * (W < 760 ? 0.47 : 0.62));
        root.style.setProperty('--wl', wl + 'px');
        root.style.setProperty('--vh', H + 'px');
        if (coarse) {
            const probe = root.appendChild(document.createElement('div'));
            probe.style.cssText = 'position:absolute;width:0;height:100lvh;visibility:hidden';
            below = Math.max(0, probe.offsetHeight - H);
            probe.remove();
        }
        for (const c of [cv, wc]) c.style.height = H + below + 'px';
        if (gl) {
            setRes();
            simTargets();
            drawName();
        }
        // on a phone the envelopes give the section its height, see river.css
        const tall = PO.layout(W, H);
        if (tall) AL.el.style.height = tall + 'px';
        measure();
        if (FL) FL.layout(W, H, wl);
    }
    function setRes() {
        dpr = Math.max(0.5, Math.min(devicePixelRatio || 1, lite ? 1.25 : 1.5) * quality);
        cv.width = Math.round(W * dpr);
        cv.height = Math.round((H + below) * dpr);
    }
    function measure() {
        for (const s of secs) {
            s.a = s.el.offsetTop;
            s.z = s.el.offsetHeight;
        }
        sheetBox = { l: sheet.offsetLeft, w: sheet.offsetWidth, h: sheet.offsetHeight };
        boatW = boat.offsetWidth;
        docH = document.documentElement.scrollHeight;
        stir();
    }

    /* ---------- input ---------- */
    let lx = 0,
        ly = 0,
        pk = 0;
    on(
        window,
        'pointermove',
        (e) => {
            stir();
            mouse.x = e.clientX;
            mouse.y = e.clientY;
            mouse.tx = (e.clientX / W) * 2 - 1;
            const s = Math.hypot(e.clientX - lx, e.clientY - ly);
            if (e.clientY > wv - 6 && s > 3) {
                drop(e.clientX, Math.max(e.clientY - wv, 2), 0.01, clamp(s / 90, 0.03, 0.2) * (calm ? 0.5 : 1));
                if (tilt > 0.5 && (pk += s) > 70) {
                    pk = 0;
                    PO.poke(e.clientX, e.clientY, clamp(s / 60, 0.12, 0.7));
                }
            }
            lx = e.clientX;
            ly = e.clientY;
        },
        { passive: true },
    );
    on(
        window,
        'pointerdown',
        (e) => {
            stir();
            lx = mouse.x = e.clientX;
            ly = mouse.y = e.clientY;
            if (e.clientY > wv - 6 && !e.target.closest('form,.env.open')) {
                drop(e.clientX, Math.max(e.clientY - wv, 3), 0.022, -0.85);
                PO.poke(e.clientX, e.clientY, 1.5);
            }
        },
        { passive: true },
    );
    on(window, 'pointerleave', () => {
        mouse.x = mouse.y = -1e4;
    });
    const tip = $('.tip');
    let tipOn = 0,
        tipS = 0,
        tipX = 0,
        tipY = 0;
    $$('.pane').forEach((a) => {
        on(a, 'pointerenter', (e) => {
            if (e.pointerType === 'mouse') {
                tipOn = 1;
                tipX = e.clientX;
                tipY = e.clientY;
            }
        });
        on(a, 'pointerleave', () => (tipOn = 0));
    });
    const mags = $$('nav a,.proj .acts a,.mail a,.send');
    mags.forEach((m) => {
        on(m, 'pointermove', (e) => {
            if (e.pointerType !== 'mouse' || calm) return;
            const b = m.getBoundingClientRect();
            m.style.transition = 'none';
            m.style.translate = `${(e.clientX - b.x - b.width / 2) * 0.22}px ${(e.clientY - b.y - b.height / 2) * 0.3}px`;
        });
        on(m, 'pointerleave', () => {
            m.style.transition = 'translate .6s cubic-bezier(.2,1.8,.4,1)';
            m.style.translate = '0 0';
        });
    });
    /* ---------- wave between sections ---------- */
    const wc = layer('wave'),
        wx = wc.getContext('2d');
    let wave = null,
        jump = 0;
    const spot = (o) => {
        return o.id === 'top'
            ? 0
            : o.id === 'all'
              ? o.a + H * (W < 760 ? 0.68 : 0.28)
              : o.id === 'skills'
                ? o.a + H * 0.75
                : o.a + Math.max(0, (o.z - H) / 2);
    };
    /** Covers the screen with a wave, runs `atCrest` while nothing is visible, then lets the water fall. */
    function sweep(atCrest) {
        if (calm) {
            atCrest();
            return;
        }
        if (wave) return;
        wc.width = Math.ceil(W / 2);
        wc.height = Math.ceil(H / 2);
        wave = { atCrest, t: performance.now(), down: 0 };
    }
    function go(id) {
        const s = secs.find((x) => x.id === id);
        if (!s) return;
        FL.closeAll();
        PO.close();
        if (calm) {
            scrollTo(0, spot(s));
            jump = 2;
            return;
        }
        if (wave) return;
        if (Math.abs(spot(s) - scrollY) < H * 0.3) {
            scrollTo({ top: spot(s), behavior: 'smooth' });
            return;
        }
        sweep(() => {
            scrollTo({ top: spot(s), behavior: 'instant' });
            jump = 2;
        });
    }
    const WC = [
        [0, [9, 48, 62]],
        [0.5, [12, 84, 104]],
        [0.8, [70, 128, 142]],
        [1, [104, 172, 192]],
    ];
    function waveCol(v, l) {
        let i = 1;
        while (i < 3 && v > WC[i][0]) i++;
        const [a, A] = WC[i - 1],
            [b, B] = WC[i],
            q = clamp((v - a) / (b - a));
        return A.map((n, j) => Math.round(mix(n, B[j], q) * l + (l > 1 ? 14 * (l - 1) * 4 : 0)));
    }
    function stepWave(now) {
        if (!wave) {
            return;
        }
        const UP = 270,
            DN = 430;
        let q;
        if (!wave.down) {
            q = clamp((now - wave.t) / UP);
            q = 1 - (1 - q) ** 2.2;
            if (q >= 1) {
                wave.atCrest();
                wave.down = performance.now() + 50;
            }
        } else {
            const z = clamp((now - wave.down) / DN);
            q = 1 - z * z * (3 - 2 * z) * 1.0;
            if (z >= 1) {
                wave = null;
                wc.style.visibility = 'hidden';
                for (let i = 0; i < 14; i++)
                    drop((W * (i + 0.5)) / 14, 4 + Math.random() * 26, 0.03, 0.35 * (i % 2 ? 1 : -1));
                return;
            }
        }
        wc.style.visibility = 'visible';
        const w = wc.width,
            h = wc.height,
            T = now / 1000;
        wx.clearRect(0, 0, w, h);
        [
            [1.55, 0.55, 0.0, 1.0],
            [1.25, 0.8, 2.1, 0.94],
            [1, 1, 4.4, 0.86],
        ].forEach(([l, al, ph, lag], i) => {
            const amp = h * 0.045 * (1 + 0.5 * Math.sin(q * 3.14)),
                y0 = mix(h * 1.16, -h * 0.16, clamp(q * (1.1 - i * 0.05)));
            const c = waveCol(todS, l);
            wx.beginPath();
            wx.moveTo(-9, h + 9);
            for (let x = -9; x <= w + 12; x += 8) {
                const f = (x / w) * 6.283;
                wx.lineTo(
                    x,
                    y0 +
                        i * h * 0.035 +
                        Math.sin(f * 1.3 + ph + T * 7) * amp +
                        Math.sin(f * 2.9 - ph + T * 10) * amp * 0.35,
                );
            }
            wx.lineTo(w + 12, h + 9);
            wx.closePath();
            const g = wx.createLinearGradient(0, y0 - amp, 0, y0 + h);
            g.addColorStop(0, `rgba(${c.map((n) => Math.min(255, n + 46))},${al})`);
            g.addColorStop(0.18, `rgba(${c},${al})`);
            g.addColorStop(1, `rgba(${c.map((n) => Math.round(n * 0.55))},${al})`);
            wx.fillStyle = g;
            wx.fill();
            wx.lineWidth = 1.6;
            wx.strokeStyle = `rgba(235,250,250,${0.3 + 0.2 * i})`;
            wx.stroke();
        });
    }
    $$('a[data-to]').forEach((a) =>
        on(a, 'click', (e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            go(a.dataset.to);
        }),
    );

    const boat = $('.boat');
    let bx = 0,
        bv = 0,
        drag = null;
    const maxS = () => docH - innerHeight,
        bw = () => W - boatW - 24;
    on(boat, 'pointerdown', (e) => {
        drag = e.clientX - bx;
        boat.setPointerCapture(e.pointerId);
    });
    on(boat, 'pointermove', (e) => {
        if (drag !== null) scrollTo(0, clamp((e.clientX - drag - 12) / bw()) * maxS());
    });
    for (const n of ['pointerup', 'pointercancel']) on(boat, n, () => (drag = null));
    on(boat, 'keydown', (e) => {
        const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (d) {
            e.preventDefault();
            scrollBy({ top: d * H * 1.25, behavior: calm ? 'auto' : 'smooth' });
        }
    });

    /* ---------- letter to boat ---------- */
    const sheet = $('.sheet'),
        mail = $('.mailboat');
    let sail = null;
    /** Folds the letter into a boat and lets it go. Resolves when the boat touches the water. */
    function foldLetter() {
        return new Promise((done) => {
            const b = sheet.getBoundingClientRect(),
                x = clamp(b.x + b.width / 2, 80, W - 80),
                land = () => {
                    splash(x, wl, 14, 190, '255,255,255');
                    sail = { x, v: 0, t: 0.5 };
                    mail.style.visibility = 'visible';
                    for (let i = -3; i < 4; i++) drop(x + i * 14, 5, 0.022, -0.8);
                    sheet.classList.remove('gone');
                    done();
                };
            if (calm) {
                sheet.style.visibility = 'hidden';
                land();
                return;
            }
            sheet.classList.add('gone');
            stir(performance.now() + 2600);
            setTimeout(() => {
                sheet.style.visibility = 'hidden';
                OR.start({ x: b.x, y: b.y, w: b.width, h: b.height }, { x, y: wl }, land);
            }, 170);
        });
    }
    function newLetter() {
        sheet.classList.remove('gone');
        sheet.style.visibility = '';
        sail = null;
        mail.style.visibility = 'hidden';
    }

    /* ---------- spray: drops thrown up by things that dive or surface ---------- */
    const dots = gl && lite ? makeSpray(gl) : null, // on a phone they are a part of the picture
        sc = dots ? null : layer('spray'),
        sx = sc && sc.getContext('2d');
    let bits = [];
    function splash(x, y, n, pow, col = '225,242,245') {
        if (calm) return;
        for (let i = 0; i < n; i++) {
            const a = (Math.random() - 0.5) * 1.5;
            bits.push({
                x: x + (Math.random() - 0.5) * 34,
                y,
                y0: y + Math.random() * 8,
                vx: Math.sin(a) * pow * (0.4 + Math.random() * 0.8),
                vy: -Math.cos(a) * pow * (0.45 + Math.random() * 0.9),
                r: 1 + Math.random() * 2.6,
                col,
            });
        }
        for (let i = -2; i < 3; i++) drop(x + i * 18, y - wv + Math.abs(i) * 2, 0.02, -0.55);
    }
    /** Warm sparks that rise and go out. */
    function sparks(x, y, n, pow) {
        if (calm) return;
        for (let i = 0; i < n; i++)
            bits.push({
                x: x + (Math.random() - 0.5) * pow * 0.4,
                y,
                vx: (Math.random() - 0.5) * pow,
                vy: -pow * (0.35 + Math.random()),
                r: 0.8 + Math.random() * 1.6,
                life: 1,
                fade: 0.5 + Math.random() * 0.7,
            });
    }
    /** One drop that falls from `y` to the water at `y0`. */
    const drip = (x, y, y0) => bits.push({ x, y, y0, vx: 0, vy: 10, r: 1 + Math.random() * 1.6, col: '255,214,160' });
    function stepSpray(dt) {
        if (!bits.length) {
            if (sc) put(sc, 'visibility', 'hidden');
            return;
        }
        if (sc) {
            if (sc.width !== W || sc.height !== H) {
                sc.width = W;
                sc.height = H;
            }
            put(sc, 'visibility', 'visible');
            sx.clearRect(0, 0, W, H);
        }
        bits = bits.filter((b) => {
            if (b.life) {
                b.life -= dt * b.fade;
                if (b.life <= 0) return false;
                b.vx *= 1 - dt * 1.6;
                b.vy = mix(b.vy, -34, dt * 1.8);
                b.x += (b.vx + Math.sin(b.life * 14 + b.r * 9) * 16) * dt;
                b.y += b.vy * dt;
                if (dots) {
                    dots.add(b.x, b.y, 0, 0, 255, 120 + 90 * b.life, 40 + 70 * b.life, Math.min(1, b.life * 1.6), b.r);
                    return true;
                }
                sx.fillStyle = `rgba(255,${(120 + 90 * b.life) | 0},${(40 + 70 * b.life) | 0},${Math.min(1, b.life * 1.6)})`;
                sx.beginPath();
                sx.arc(b.x, b.y, b.r, 0, 7);
                sx.fill();
                return true;
            }
            b.vy += 1150 * dt;
            b.x += b.vx * dt;
            b.y += b.vy * dt;
            if (b.vy > 0 && b.y > b.y0) {
                if (b.r > 1.8) drop(b.x, b.y0 - wv, 0.008, -0.14);
                return false;
            }
            const l = Math.hypot(b.vx, b.vy) || 1,
                tx = (-b.vx / l) * Math.min(9, l * 0.018),
                ty = (-b.vy / l) * Math.min(9, l * 0.018);
            if (dots) {
                dots.add(b.x, b.y, tx, ty, ...b.col.split(',').map(Number), 0.85, b.r / 2);
                return true;
            }
            sx.strokeStyle = `rgba(${b.col},.85)`;
            sx.lineWidth = b.r;
            sx.lineCap = 'round';
            sx.beginPath();
            sx.moveTo(b.x, b.y);
            sx.lineTo(b.x + tx, b.y + ty);
            sx.stroke();
            return true;
        });
    }

    /* ---------- frame ---------- */
    let raf = 0,
        shown = '',
        shownAt = 0,
        panS = 0,
        t0 = performance.now(),
        last = t0,
        busyTill = t0 + 4000,
        steps = 2,
        nextCover = 0,
        acts = '',
        intro = 0,
        todS = 0,
        idle = 0,
        shore = '',
        dayOn = null;
    // ?test, for the preview only
    const off = {},
        meter = location.search.includes('test')
            ? makeMeter(
                  root,
                  off,
                  () => [SK.a + H * 0.15, SK.a + H * 2.1],
                  (q) => {
                      quality = q;
                      resized = true;
                  },
              )
            : null;
    function frame(now) {
        raf = requestAnimationFrame(frame);
        const began = performance.now(),
            y = scrollY;
        if (y !== lastY || bits.length || wave || (sail && sail.x < W + 160)) stir(now);
        // water that only breathes does not need every frame of a phone: half of them saves the battery
        const rest = lite && now > busyTill;
        if (rest && now - last < 30) return;
        steps = rest ? 4 : 2;
        // the next picture while nobody scrolls
        if (lite && intro === 1 && y === lastY && now > nextCover) {
            nextCover = now + 200;
            loadCover(secs.find((s) => s.cover && !s.asked));
        }
        const prev = last,
            dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        const t = (now - t0) / 1000,
            k = dt * 60;
        scrollV = mix(scrollV, (y - lastY) / Math.max(dt, 0.008), 0.2);
        const dy = y - lastY;
        lastY = y;
        if (T.name || !gl) intro = calm ? 1 : Math.min(1, intro + Math.min(0.12, (now - prev) / 1000) / 1.7);
        mouse.ty = mix(mouse.ty, mouse.tx, Math.min(1, 0.06 * k));
        // which section stands on the water
        let tod = 0;
        const c = y + H / 2;
        for (let i = 0; i < secs.length; i++) {
            const s = secs[i],
                a = s.a + (i ? H * (s === AL && W < 760 ? 0.45 : 0.02) : -H),
                z = s.a + s.z - (i < secs.length - 1 ? H * 0.02 : -H),
                e = H * 0.34;
            let r = Math.min(smooth(a, a + e, c), 1 - smooth(z - e, z, c));
            if (!i) r *= 1 - (1 - intro) ** 3;
            s.d = r - s.r;
            s.r = r;
            const stand = r > 0.6 ? 2 : r > 0.01 ? 1 : 0;
            if (stand !== s.stand) {
                s.stand = stand;
                s.st.classList.toggle('on', stand > 0);
                s.st.classList.toggle('live', stand > 1);
            }
            put(
                s.st,
                'opacity',
                s === AL && W < 760
                    ? '1'
                    : // the title of the skills waits until the view is up
                      (smooth(0.25, 0.9, r) * (s === SK && W < 760 ? 1 - smooth(0.05, 0.4, tilt) : 1)).toFixed(3),
            );
            put(s.st, '--r', r > 0.01 ? r.toFixed(3) : '0');
            if (Math.abs(s.d) > 0.001) stir(now);
            if (lite && Math.abs(c - s.a - s.z / 2) < s.z / 2 + H * 1.5) loadCover(s);
            const m = s.a + s.z / 2,
                n = secs[i + 1];
            if (n) {
                const m2 = n.a + n.z / 2;
                if (c >= m && c < m2) tod = mix(s.t, n.t, smooth(s === SK ? 0.45 : 0.1, 0.95, (c - m) / (m2 - m)));
                else if (c >= m2) tod = n.t;
            }
        }
        const J = jump > 0;
        if (J) {
            jump--;
            todS = tod;
            intro = 1;
            lastY = y;
            scrollV = 0;
        }
        todS = mix(todS, tod, Math.min(1, 0.12 * k));
        mouse.v = mix(mouse.v, Math.hypot(mouse.x - mouse.lx, mouse.y - mouse.ly) / Math.max(k, 0.2), 0.4);
        mouse.lx = mouse.x;
        mouse.ly = mouse.y;
        const day = todS > 0.7;
        if (day !== dayOn) {
            dayOn = day;
            root.classList.toggle('day', day);
        }
        const cur = secs.reduce((a, b) => (b.r > a.r ? b : a));
        const act = cur.id === 'project' ? 'all' : cur.id;
        if (act !== acts) {
            acts = act;
            $$('nav a').forEach((a) =>
                a.dataset.to === act ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'),
            );
        }
        if (cur.id !== shown && cur.r > 0.6) {
            shown = cur.id;
            shownAt = now;
        } else if (shownAt && now - shownAt > 500 && !wave) {
            shownAt = 0;
            onSection(shown);
        }
        {
            const g = PO.hold(AL, c, now, tilt, J || calm)
                ? 1
                : W < 760
                  ? smooth(AL.a + H * 0.44, AL.a + H * 1.08, c) *
                    (1 - smooth(AL.a + AL.z - H * 0.34, AL.a + AL.z - H * 0.02, c))
                  : smooth(AL.a - H * 0.14, AL.a + H * 0.58, c) *
                    (1 - smooth(AL.a + AL.z - H * 0.66, AL.a + AL.z + H * 0.02, c));
            tilt = J ? g : mix(tilt, g, 1 - Math.pow(0.84, k));
            if (tilt < 0.0006 && !g) tilt = 0;
            if (tilt > 0.9994) tilt = 1;
            if (Math.abs(g - tilt) > 0.001 || Math.abs(tod - todS) > 0.002) stir(now);
            CAM.f = H * 1.12;
            CAM.p0 = Math.atan((H / 2 - wl) / CAM.f);
            CAM.p = mix(CAM.p0, Math.PI / 2, tilt);
            wv = tilt > 0.5 ? 0 : wl;
        }
        if (lite && !off.colour) paintShore(y);
        moveHeader(y, dy);
        // objects in the scene
        const vis = secs.filter((s) => s.obj && s.r > 0.002).slice(0, 2);
        vis.forEach((s) => {
            s.b = rect(s.obj, s.i);
            if (Math.abs(s.d) > 0.002 && !calm)
                for (let j = 0; j < 2; j++)
                    drop(
                        s.b.x + (Math.random() - 0.5) * s.b.w,
                        3 + Math.random() * 8,
                        0.013,
                        clamp(s.d * 7, -0.3, 0.3) * (Math.random() + 0.3),
                    );
            if (s.pane) {
                const q = s.b;
                put(s.pane, 'left', q.x - q.w / 2 + 'px');
                put(s.pane, 'top', wl - q.h + 'px');
                put(s.pane, 'width', q.w + 'px');
                put(s.pane, 'height', q.h + 'px');
            }
        });
        // paper boat = scroll position
        const nx = 12 + clamp(y / Math.max(1, maxS())) * bw(),
            pv = bx;
        bx = J ? nx : mix(bx, nx, Math.min(1, 0.16 * k));
        bv = mix(bv, bx - pv, 0.2);
        boat.style.transform = `translate(${bx.toFixed(1)}px,${(tilt ? Math.max(-900, H / 2 - CAM.f * Math.tan(Math.min(CAM.p, 1.5)) - wl) : 0) + (calm ? 0 : Math.sin(t * 1.4) * 2.2)}px) rotate(${((calm ? 0 : Math.sin(t * 1.1) * 2.4) - clamp(bv * 1.6, -14, 14)).toFixed(2)}deg)`;
        {
            put(boat, 'clip-path', FL.cover(bx, bx + boatW));
        }
        if (!tilt && Math.abs(bx - pv) > 0.5)
            drop(bx + boatW / 2 - Math.sign(bv) * 14, 4, 0.012, clamp(Math.abs(bx - pv) * 0.02, 0.02, 0.16));
        if (sail) {
            sail.t += dt;
            sail.v = Math.min(4.2, sail.v + dt * 1.3);
            sail.x += sail.v * k * (calm ? 0 : 1);
            if (sail.x < W + 160) {
                mail.style.transform = `translate(${sail.x - 56}px,${Math.sin(t * 2) * 3 - Math.max(0, 1 - sail.t * 2) * 30}px) rotate(${Math.sin(t * 1.7) * 4 - 3}deg)`;
                drop(sail.x - 34, 5, 0.013, 0.07);
            } else mail.style.visibility = 'hidden';
        }
        panS = mix(panS, clamp(y / Math.max(1, maxS())), J ? 1 : Math.min(1, 0.09 * k));
        // tip
        tipS = mix(tipS, tipOn && cur.r > 0.6 ? 1 : 0, Math.min(1, 0.2 * k));
        tipX = mix(tipX, mouse.x, Math.min(1, 0.2 * k));
        tipY = mix(tipY, mouse.y, Math.min(1, 0.2 * k));
        if (tipS > 0.0005) {
            put(tip, '--x', tipX.toFixed(1) + 'px');
            put(tip, '--y', tipY.toFixed(1) + 'px');
        }
        put(tip, '--s', tipS.toFixed(3));
        // a little life of its own
        if (!calm) {
            idle += dt;
            if (idle > 1.7) {
                idle = 0;
                drop(Math.random() * W, 20 + Math.random() ** 2 * (H - wv) * 0.9, 0.012, -0.28);
            }
            if (Math.abs(scrollV) > 300)
                drop(Math.random() * W, 4 + Math.random() * 30, 0.02, clamp(scrollV / 9000, -0.16, 0.16));
        }
        PO.step(AL, c, t, dt, now, calm, wv, tilt, CAM, y);
        if (off.sparks) bits.length = 0;
        stepSpray(dt);
        OR.step(now);
        if (FL.step(c, SK, AB, t, dt, mouse, calm, tilt)) stir(now);
        const drawing = performance.now();
        if (gl) {
            render(t, vis);
            if (!off.lanterns)
                FL.render(t, todS, G.f.length ? { t: G.f[G.i].t, nx: G.nx, ny: G.ny } : null, T.none.t, calm);
            if (dots) dots.draw(W, H, [H + below, below], dpr);
        }
        stepWave(now);
        if (meter) {
            const done = performance.now();
            meter(now, drawing - began, done - drawing);
        }
        if (gl && !rest && !meter) tune(now - prev, cur === SK ? 1 : 0);
    }
    /** Keeps every frame drawn for a while: something moves. */
    function stir(now = performance.now()) {
        busyTill = Math.max(busyTill, now + 700);
    }
    /**
     * Lowers the resolution when the device cannot keep up. Low Power Mode holds iPhones at 30 frames whatever we
     * draw, so if two steps down did not help, the sharp picture comes back.
     */
    const pace = { sum: 0, n: 0, was: 0, vain: 0, limit: lite ? 21 : 27 };
    let resized = false; // a canvas is empty after a change of size, so it changes right before it is painted
    // lanterns cost more than the rest of the river, so they have a quality of their own
    const best = [1, lite ? 0.8 : 1];
    let heavy = 0;
    function tune(gap, lanterns) {
        if (lanterns !== heavy) {
            best[heavy] = quality;
            heavy = lanterns;
            resized ||= best[heavy] !== quality;
            quality = best[heavy];
            pace.sum = pace.n = pace.was = pace.vain = 0;
            return;
        }
        if (gap > 200 || document.hidden) return; // a sleeping tab, not a slow device
        pace.sum += gap;
        if (++pace.n < 30 && (pace.sum < 400 || pace.n < 6)) return;
        const mean = pace.sum / pace.n;
        pace.sum = pace.n = 0;
        if (pace.was) {
            pace.vain = mean > pace.was * 0.92 ? pace.vain + 1 : 0;
            pace.was = 0;
            if (pace.vain > 1) {
                pace.limit = mean * 1.3;
                pace.vain = 0;
                quality = 1;
                resized = true;
                return;
            }
        }
        if (mean <= pace.limit || quality < (lite ? 0.7 : 0.4)) return;
        pace.was = mean;
        quality *= mean > 60 && !lite ? 0.55 : 0.8;
        resized = true;
    }
    const scene = $('.scene'),
        ground = $('.ground'),
        header = $('header'),
        at = (key, t) => {
            const q = t < 0.5 ? t * 2 : t < 0.8 ? 1 + smooth(0.5, 0.8, t) : 2 + (t - 0.8) * 5,
                i = Math.min(2, Math.floor(q));
            return key[i].map((v, j) => mix(v, key[i + 1][j], q - i));
        };
    /**
     * Under the bars of a phone Safari shows only the page itself, never a fixed picture. So the page takes the
     * colour of the water, its part above the middle of the screen takes the colour of the sky, and the picture
     * melts into them at the edges. The border between the two is behind the picture: it may lag half a screen.
     */
    function paintShore(y) {
        put(ground, 'transform', `translateY(${Math.round((y / H) * 4) * (H / 4) - H * 1.5}px)`);
        const t = Math.round(todS * 48) / 48,
            q = Math.round(tilt * 12) / 12,
            [sky, deep] = [SKY, DEEP].map(
                (key) => `rgb(${at(key, t).map((v, i) => Math.round(mix(v, STRAIGHT_DOWN[i], q)))})`,
            );
        if (sky + deep === shore) return;
        shore = sky + deep;
        ground.style.backgroundColor = sky;
        scene.style.setProperty('--sky', sky);
        scene.style.setProperty('--deep', deep);
        for (const el of [document.documentElement, document.body]) el.style.backgroundColor = deep;
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', sky);
    }
    /** On a phone the menu leaves on the way down and comes back on the way up. */
    let turn = 0,
        away = false;
    function moveHeader(y, dy) {
        if (dy) turn = Math.sign(dy) === Math.sign(turn) ? turn + dy : dy;
        const hide = W < 760 && y > 80 && (turn > 8 || (away && turn > -24));
        if (hide !== away) header.classList.toggle('away', (away = hide));
        const over = W < 760 && tilt > 0.5;
        if (over !== root.classList.contains('over')) root.classList.toggle('over', over);
    }
    let topWas = false;
    const D8 = new Float32Array(32);
    function render(t, vis) {
        if (resized) {
            resized = false;
            setRes();
        }
        const D = H - wv;
        if (topWas !== wv < 1) {
            topWas = wv < 1;
            for (const f of G.f) {
                gl.bindFramebuffer(gl.FRAMEBUFFER, f.b);
                gl.clearColor(0, 0, 0, 1);
                gl.clear(gl.COLOR_BUFFER_BIT);
            }
            drops.length = 0;
        }
        if (G.float && G.f.length && !off.sim) {
            const u = G.sim.u;
            gl.useProgram(G.sim.p);
            gl.viewport(0, 0, G.nx, G.ny);
            gl.activeTexture(gl.TEXTURE0);
            gl.uniform1i(u.s, 0);
            gl.uniform2f(u.px, 1 / G.nx, 1 / G.ny);
            gl.uniform1f(u.asp, G.ny / G.nx);
            for (let n = 0; n < steps; n++) {
                D8.fill(0);
                for (let i = 0; i < 8; i++) {
                    const q = drops.shift();
                    D8.set(q ? [q[0] / W, q[1] / D, q[2] * (W < 760 ? 2 : 1), q[3]] : [0, 0, 1, 0], i * 4);
                }
                gl.uniform4fv(u.d, D8);
                gl.bindTexture(gl.TEXTURE_2D, G.f[G.i].t);
                gl.bindFramebuffer(gl.FRAMEBUFFER, G.f[1 - G.i].b);
                gl.drawArrays(gl.TRIANGLES, 0, 3);
                G.i = 1 - G.i;
            }
        } else drops.length = 0;
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.viewport(0, 0, cv.width, cv.height);
        const u = G.main.u;
        gl.useProgram(G.main.p);
        const L = (o) => {
            const x = o && T[o.obj];
            return x ? Math.max(0, Math.log2(x.w / (o.b.w * dpr))) : 0;
        };
        gl.uniform2f(u.lod, L(vis[0]), L(vis[1]));
        const bind = (n, un, tx) => {
            gl.activeTexture(gl.TEXTURE0 + n);
            gl.bindTexture(gl.TEXTURE_2D, tx);
            gl.uniform1i(un, n);
        };
        bind(0, u.S, G.f.length ? G.f[G.i].t : T.none.t);
        bind(1, u.K, T.bank.t);
        gl.uniform2f(u.R, W, H);
        gl.uniform2f(u.C, H + below, below);
        gl.uniform1f(u.w, H - wl);
        gl.uniform1f(u.t, t);
        gl.uniform1f(u.tod, todS);
        gl.uniform1f(u.tilt, tilt);
        gl.uniform1f(u.simK, smooth(0.08, 0.5, Math.abs(tilt * 2 - 1)));
        gl.uniform1f(u.top2, wv < 1 ? 1 : 0);
        gl.uniform4f(u.cam, Math.sin(CAM.p), Math.cos(CAM.p), Math.sin(CAM.p0), Math.cos(CAM.p0));
        gl.uniform1f(u.foc, CAM.f);
        gl.uniform1f(u.amb, calm ? 0 : 1);
        gl.uniform1f(u.simOn, G.f.length ? 1 : 0);
        gl.uniform2f(u.M, calm ? 0 : mouse.ty, panS);
        gl.uniform2f(u.sp, 1 / (G.nx || 1), 1 / (G.ny || 1));
        [
            ['A', 'ra', 'ia', 'ga'],
            ['B', 'rb', 'ib', 'gb'],
        ].forEach(([s, r, n, g], i) => {
            const o = vis[i],
                tx = o && T[o.obj];
            bind(2 + i, u[s], (tx || T.none).t);
            const b = o ? o.b : { x: 0, w: 1, h: 1, d: 0 };
            gl.uniform4f(u[r], b.x, b.w, b.h, b.d);
            gl.uniform3f(u[n], o && o.obj !== 'name' ? 1 : 0, tx ? 1 : 0, o ? o.r : 0);
            const c = (o && o.pane && o.tint) || [0, 0, 0];
            gl.uniform3f(u[g], ...c);
        });
        if (!off.water) gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    /* ---------- start ---------- */
    const AL = secs.find((s) => s.id === 'all'),
        SK = secs.find((s) => s.id === 'skills'),
        AB = secs.find((s) => s.id === 'about');
    if (!gl) root.classList.add('nogl');
    PO = makePost({ $, $$, on, clamp, mix, smooth, drop });
    OR = makeFold({ clamp, mix, cv: layer('origami') });
    FL = makeFloat({
        $,
        $$,
        on,
        root,
        signal,
        clamp,
        mix,
        smooth,
        drop,
        gl,
        lite,
        dpr: () => dpr,
        frameBox: () => [H + below, below],
        splash,
        sparks,
        drip,
        skills,
        text,
        onNote,
        FONT,
    });
    if (gl) {
        initGL();
        on(cv, 'webglcontextlost', (e) => e.preventDefault());
        on(cv, 'webglcontextrestored', () => location.reload());
    }
    resize();
    on(window, 'resize', resize);
    const sizes = new ResizeObserver(measure);
    [AL.el, sheet].forEach((el) => sizes.observe(el));
    on(document, 'visibilitychange', () => {
        cancelAnimationFrame(raf);
        if (document.hidden) return;
        last = performance.now();
        raf = requestAnimationFrame(frame);
    });
    Promise.race([
        document.fonts.load(`700 200px ${FONT}`, text().name.join('')),
        new Promise((r) => setTimeout(r, 2500)),
    ]).then(() => {
        if (gl && !signal.aborted) {
            drawName();
            FL.redraw();
        }
    });
    if (start !== 'top') {
        const s = secs.find((x) => x.id === start),
            land = () =>
                setTimeout(() => {
                    if (signal.aborted) return;
                    measure();
                    scrollTo({ top: spot(s), behavior: 'instant' });
                    jump = 2;
                }, 30);
        if (document.readyState === 'complete') land();
        else on(window, 'load', land, { once: true });
    }
    raf = requestAnimationFrame(frame);
    return {
        go,
        sweep,
        foldLetter,
        newLetter,
        setNote: FL.setNote,
        /** The language changed: redraw what is painted rather than written. */
        relabel() {
            if (gl) drawName();
            FL.relabel();
            measure();
            resize();
        },
        destroy() {
            ac.abort();
            cancelAnimationFrame(raf);
            sizes.disconnect();
            PO.destroy();
            FL.destroy();
            layers.forEach((c) => c.remove());
            if (gl) gl.getExtension('WEBGL_lose_context')?.loseContext();
            root.classList.remove('day', 'nogl', 'asking', 'touch', 'over');
            for (const el of [document.documentElement, document.body]) el.style.backgroundColor = '';
            header.classList.remove('away');
        },
    };
}
