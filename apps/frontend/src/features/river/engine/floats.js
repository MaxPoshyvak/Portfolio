import { put } from './dom';
import { glKit } from './gl';
import { FLOAT_FS, QUAD_VS } from './shaders';

/** Things that float on the water: paper lanterns (skills) and the bottle (AI). */
export function makeFloat(X) {
    const { $, $$, on, root, signal, clamp, mix, smooth, drop, gl, splash, sparks, drip, skills, text, onNote, FONT } =
            X,
        { build, tex } = glKit(gl);
    const st = $('.skills'),
        L = [];
    let W = 1,
        H = 1,
        wl = 1,
        P = null,
        igT = 0,
        open = null,
        hot = null;
    const added = [],
        esc = (s) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
    skills.forEach((g, i) => {
        const el = document.createElement('button');
        el.type = 'button';
        el.className = 'lan';
        el.setAttribute('aria-haspopup', 'dialog');
        el.textContent = g.big;
        st.append(el);
        added.push(el);
        const l = { n: g.big, g: g.key, names: g.names, big: 1, i, el };
        L.push(l);
        on(el, 'click', () => unfold(l));
    });
    const relabel = () => {
        closePaper();
        L.forEach((l) => l.big && l.el.setAttribute('aria-label', text().unfold(l.n, text().categories[l.g])));
    };
    let sd = 11;
    const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    {
        const rest = skills
            .flatMap((g) => g.names.filter((n) => n !== g.big).map((n) => ({ n, g: g.key })))
            .map((o) => [rnd(), o])
            .sort((a, b) => a[0] - b[0])
            .map((o) => o[1]);
        rest.forEach((r, i) =>
            L.push({
                ...r,
                i: i + 4,
                rx: (i + 0.5) / rest.length + (rnd() - 0.5) * 0.03,
                rd: rnd(),
            }),
        );
    }
    L.forEach((l) =>
        Object.assign(l, {
            ox: 0,
            oy: 0,
            vx: 0,
            vy: 0,
            gl: 0,
            go: 0,
            st: 0,
            dep: 1.6,
            vd: 0,
            tm: 0,
            hit: 0,
            air: 0,
            wet: 0,
            pp: 1,
            pk: 0,
            ph: rnd() * 6.3,
            seed: rnd(),
        }),
    );
    const sky = $('.sky', st);
    const tag = document.createElement('div');
    tag.className = 'tag';
    tag.setAttribute('aria-hidden', 'true');
    st.append(tag);
    added.push(tag);
    function label(n) {
        const c = document.createElement('canvas');
        c.width = 640;
        c.height = 250;
        const x = c.getContext('2d');
        let s = 190;
        x.letterSpacing = '-0.04em';
        x.font = `650 ${s}px ${FONT}`;
        s = Math.min(172, (s * 590) / x.measureText(n).width);
        x.font = `650 ${s}px ${FONT}`;
        x.textAlign = 'center';
        x.textBaseline = 'middle';
        x.fillText(n, 320, 128);
        return tex(c);
    }
    function bottleTex(full) {
        const c = document.createElement('canvas');
        c.width = 720;
        c.height = 240;
        const x = c.getContext('2d');
        const path = () => {
            x.beginPath();
            x.moveTo(62, 36);
            x.lineTo(400, 36);
            x.bezierCurveTo(470, 36, 478, 84, 540, 86);
            x.lineTo(626, 86);
            x.lineTo(626, 154);
            x.lineTo(540, 154);
            x.bezierCurveTo(478, 156, 470, 204, 400, 204);
            x.lineTo(62, 204);
            x.quadraticCurveTo(28, 204, 28, 170);
            x.lineTo(28, 70);
            x.quadraticCurveTo(28, 36, 62, 36);
            x.closePath();
        };
        path();
        let g = x.createLinearGradient(0, 36, 0, 204);
        g.addColorStop(0, 'rgba(196,226,212,.60)');
        g.addColorStop(0.45, 'rgba(120,172,156,.34)');
        g.addColorStop(1, 'rgba(38,104,104,.66)');
        x.fillStyle = g;
        x.fill();
        if (full) {
            x.save();
            x.translate(235, 124);
            x.rotate(-0.05);
            g = x.createLinearGradient(0, -46, 0, 46);
            g.addColorStop(0, '#fffaf0');
            g.addColorStop(0.55, '#f3e6cb');
            g.addColorStop(1, '#bfa67c');
            x.fillStyle = g;
            x.beginPath();
            x.roundRect(-160, -44, 330, 88, 12);
            x.fill();
            x.fillStyle = '#d9c49b';
            x.beginPath();
            x.ellipse(170, 0, 15, 44, 0, 0, 7);
            x.fill();
            x.strokeStyle = '#8d7448';
            x.lineWidth = 2.5;
            x.beginPath();
            for (let a = 0; a < 15; a += 0.2) x.lineTo(170 + Math.cos(a) * a * 0.9, Math.sin(a) * a * 2.7);
            x.stroke();
            x.fillStyle = '#b3261e';
            x.fillRect(-14, -46, 15, 92);
            x.beginPath();
            x.moveTo(-6, 0);
            x.lineTo(-34, -26);
            x.lineTo(-34, 14);
            x.lineTo(22, -26);
            x.lineTo(22, 14);
            x.closePath();
            x.fill();
            x.restore();
        }
        path();
        x.lineWidth = 5;
        x.strokeStyle = 'rgba(222,248,242,.75)';
        x.stroke();
        x.fillStyle = 'rgba(255,255,255,.72)';
        x.beginPath();
        x.roundRect(70, 54, 300, 11, 6);
        x.fill();
        x.beginPath();
        x.roundRect(520, 97, 88, 7, 4);
        x.fill();
        x.fillStyle = 'rgba(255,255,255,.22)';
        x.beginPath();
        x.roundRect(64, 176, 320, 9, 5);
        x.fill();
        x.fillStyle = 'rgba(190,232,224,.9)';
        x.beginPath();
        x.roundRect(606, 78, 24, 84, 7);
        x.fill();
        g = x.createLinearGradient(0, 90, 0, 150);
        g.addColorStop(0, '#dcb381');
        g.addColorStop(1, '#8c5f35');
        x.fillStyle = g;
        x.beginPath();
        x.roundRect(626, 92, 58, 56, 7);
        x.fill();
        return tex(c);
    }
    let T = {};
    if (gl) {
        P = build(QUAD_VS, FLOAT_FS);
        T.b1 = bottleTex(1);
        T.b0 = bottleTex(0);
    }
    const redraw = () => {
        if (gl)
            L.filter((l) => l.big).forEach((l) => {
                if (l.tx) gl.deleteTexture(l.tx.t);
                l.tx = label(l.n);
            });
    };
    /* bottle */
    const B = { x: 0, ox: 0, vx: 0, a: 0, ang: 1.4, dep: 1, vd: 0, st: 0, tm: 0 },
        bb = $('.bottle');
    function layout(w, h, wl_) {
        W = w;
        H = h;
        wl = wl_;
        const m = W < 760,
            D = H - wl,
            S = m ? Math.min(W * 0.47, H * 0.25) : Math.min(H * 0.35, W * 0.225);
        const pos = m
            ? [
                  [0.25, 0.36, 0.94],
                  [0.52, 0.86, 1.08],
                  [0.75, 0.47, 1],
                  [0.55, 0.1, 0.42],
              ]
            : [
                  [0.19, 0.6, 1],
                  [0.485, 0.84, 1.1],
                  [0.848, 0.62, 1],
                  [0.665, 0.14, 0.44],
              ];
        L.forEach((l) => {
            if (l.big) {
                const p = pos[l.i];
                l.bx = p[0] * W;
                l.d = p[1];
                l.h = S * p[2];
            } else {
                l.d = 0.012 + Math.pow(l.rd, 1.7) * (m ? 0.22 : 0.27);
                l.bx = ((l.rx * 1.7 + l.rd * 0.4) % 1) * W * 0.96 + W * 0.02;
                l.h = (m ? 15 : 17) + l.d * S * 0.52;
                l.hide = m && l.i % 2;
            }
            l.w = l.h * 0.8;
            if (l.big) {
                put(l.el, 'width', l.w + 'px');
                put(l.el, 'height', l.h * 1.12 + 'px');
                put(l.el, 'z-index', String(Math.round(l.d * 9)));
            }
        });
        L.sort((a, b) => a.d - b.d);
        // far lights surface first, from the middle outwards, then the big ones come up right in front of you
        L.forEach(
            (l) => (l.del = l.big ? [1.15, 1.75, 1.4, 0.85][l.i] : 0.05 + Math.abs(l.bx / W - 0.5) * 1.3 + l.rd * 0.2),
        );
        B.w = m ? 150 : clamp(W * 0.165, 170, 250);
        B.h = B.w / 3;
        put(bb, 'width', B.w + 'px');
        put(bb, 'height', B.h * 1.5 + 'px');
        B.bx = m ? W * 0.27 : W * 0.04 + B.w * 0.62;
        B.d = m ? 0.79 : 0.4;
    }
    /* unfolding paper */
    let dlg = null;
    function closePaper(focus) {
        if (!dlg) return;
        const d = dlg,
            l = open;
        dlg = null;
        open = null;
        d.classList.remove('open');
        setTimeout(() => d.remove(), 620);
        if (l) {
            drop(l.bx, l.d * (H - wl), 0.02, -0.4);
            if (focus) l.el.focus({ preventScroll: true });
        }
    }
    let learned = 0;
    function unfold(l) {
        learned = 1;
        if (open === l) return closePaper(1);
        closePaper();
        closeNote();
        open = l;
        const list = l.names,
            title = esc(text().categories[l.g]),
            rows = [];
        for (let i = 0; i < list.length; i += 2) rows.push(list.slice(i, i + 2));
        const strips = [];
        for (let i = 0; i < rows.length; i += 2) strips.push(rows.slice(i, i + 2));
        const d = document.createElement('div');
        d.className = 'paper';
        d.setAttribute('role', 'dialog');
        d.setAttribute('aria-label', text().categories[l.g]);
        const sh = W < 760 ? 88 : 104,
            w = Math.min(W < 760 ? W - 36 : 460, W - 36),
            tot = sh * (strips.length + 1);
        let html = '';
        for (let i = strips.length - 1; i >= 0; i--)
            html = `<div class="strip" style="--i:${i + 1};--f:${i % 2 ? -1 : 1}"><ul>${strips[i]
                .flat()
                .map((n) => `<li>${esc(n)}</li>`)
                .join('')}</ul>${html}</div>`;
        d.innerHTML = `<div class="strip first" style="--i:0;--f:0"><h3>${title}</h3><button type="button">${esc(text().fold)}</button>${html}</div>`;
        const cy = wl + l.d * (H - wl) - l.h * 0.5;
        d.style.cssText = `--sh:${sh}px;width:${w}px;left:${clamp(l.bx - w / 2, 18, W - w - 18)}px;top:${clamp(cy - tot / 2, 76, Math.max(76, H - tot - 18))}px`;
        root.append(d);
        dlg = d;
        d.offsetWidth;
        requestAnimationFrame(() => d.classList.add('open'));
        on($('button', d), 'click', () => closePaper(1));
        setTimeout(() => {
            if (dlg === d) $('button', d).focus({ preventScroll: true });
        }, 60);
        drop(l.bx, l.d * (H - wl), 0.03, -0.9);
    }
    /* The note itself is a React component: here it only empties the bottle. */
    let noteOn = 0;
    const closeNote = () => {
        if (noteOn) onNote(false);
    };
    function setNote(v) {
        if (!!noteOn === v) return;
        noteOn = v ? 1 : 0;
        root.classList.toggle('asking', v);
        if (v) {
            closePaper();
            drop(B.bx, B.d * (H - wl), 0.03, -0.8);
        }
    }
    on(window, 'keydown', (e) => {
        if (e.key === 'Escape') closePaper(1);
    });
    on(window, 'pointerdown', (e) => {
        if (dlg && !e.target.closest('.paper,.lan')) closePaper();
    });

    /* per frame */
    let act = false;
    function step(c, sec, ab, t, dt, mouse, calm, tilt) {
        const k = dt * 60,
            D = H - wl,
            E = (c - sec.a) / H,
            lift = clamp((E - 1.75) / 1.4),
            // lanterns do not turn with the camera, so they show only when it looks at the horizon
            level = 1 - smooth(0.0005, 0.02, tilt),
            under = smooth(0.03, 0.34, E),
            // who scrolls on while the lanterns come up sees the same thing, only faster
            haste = 1 + 2.4 * smooth(0, 0.12, lift);
        const was = act;
        act = E > 0.02 && lift < 1;
        if (act && !was)
            L.forEach((l) => {
                l.st = lift > 0 ? 1 : 0;
                l.dep = lift > 0 ? 0 : 1.6;
                l.gl = lift > 0 ? 1 : 0;
                l.tm = 9 * l.st;
                l.go = l.st;
                l.hit = 2;
                l.vd = 0;
            });
        if (E < 0.4 || level < 1) igT = 0;
        else igT += dt * haste;
        if ((E < 0.4 || lift > 0.02) && dlg) closePaper();
        put(sky, 'opacity', (1 - smooth(0.02, 0.12, lift)).toFixed(3));
        const ready = E > 0.4 && lift < 0.03;
        let near = null,
            nd = 34;
        if (act)
            for (const l of L) {
                const y0 = wl + l.d * D;
                const dx = l.bx + l.ox - mouse.x,
                    dy = (y0 - l.h * 0.4 - mouse.y) * 1.2,
                    Rr = Math.max(120, l.w * 1.1),
                    d = Math.hypot(dx, dy);
                let ax = -l.ox * 0.01,
                    ay = -l.oy * 0.02;
                if (d < Rr && d > 0 && !calm && open !== l && mouse.v > 1.5) {
                    const q = (1 - d / Rr) ** 2 * Math.min(mouse.v, 30) * 0.045;
                    ax += (dx / d) * q;
                    ay -= q * 0.5;
                }
                l.vx = (l.vx + ax * k) * 0.95 ** k;
                l.vy = (l.vy + ay * k) * 0.93 ** k;
                l.ox += l.vx * k;
                l.oy += l.vy * k;
                // surfacing: dep is the depth in lantern heights, below 0 it jumps out of the water
                const ds = Math.min(0.05, dt * haste);
                l.tm += ds;
                if (l.st !== 1 && (calm ? E > 0.3 : igT > l.del && lift < 0.5)) {
                    l.st = 1;
                    l.tm = 0;
                    l.hit = 0;
                    l.vd = -1.5;
                    l.dep = Math.min(l.dep, 1.24);
                    if (calm) {
                        l.dep = l.vd = 0;
                        l.hit = 2;
                    }
                } else if (l.st === 1 && E < 0.24) {
                    l.st = 2;
                    l.tm = 0;
                    l.hit = 0;
                    l.vd = calm ? 9 : -0.6;
                }
                if (l.st === 1) {
                    l.vd += (-l.dep * (l.dep > 0 ? 44 : 62) - l.vd * (l.dep > 0 ? 2.6 : 4.4)) * ds;
                    l.dep += l.vd * ds;
                    if (!l.hit && l.dep < 0.55) {
                        l.hit = 1;
                        l.gl = l.big ? 1.75 : 1.5;
                        l.wet = l.big ? 1.3 : 0;
                        if (l.big) {
                            const m = l.h / 200;
                            splash(l.bx, y0, 34, 300 + 170 * m, '255,206,146');
                            sparks(l.bx, y0 - l.h * 0.35, 26, 130 + 110 * m);
                            for (let i = -3; i < 4; i++) drop(l.bx + i * l.w * 0.2, l.d * D, 0.035, -1);
                        } else if (!l.hide) {
                            drop(l.bx, l.d * D, 0.012, -0.5);
                            sparks(l.bx, y0 - l.h * 0.5, 2, 46);
                        }
                    } else if (l.hit === 1 && l.vd > 0 && l.tm > 0.3) {
                        l.hit = 2;
                        if (l.big) splash(l.bx, y0, 12, 170, '255,206,146');
                    }
                } else if (l.st === 2) {
                    l.vd += 15 * dt;
                    l.dep = Math.min(1.6, l.dep + l.vd * dt);
                    if (!l.hit && l.dep > 0.15) {
                        l.hit = 1;
                        if (l.big) splash(l.bx, y0, 16, 230, '255,206,146');
                    }
                    if (l.dep >= 1.6) {
                        l.st = 0;
                        l.vd = 0;
                    }
                } else l.dep = mix(1.6, 1.24, under);
                const want =
                    l.st === 1
                        ? (hot === l ? 1.12 : 1) * (open && open !== l ? (l.g === open.g ? 1.15 : 0.62) : 1) +
                          smooth(0, 0.1, lift) * 0.12
                        : under * (0.8 + 0.2 * Math.sin(t * 2.3 + l.ph * 4));
                l.gl = mix(l.gl, want, 1 - Math.pow(0.95, k));
                if (l.big) {
                    let w = hot === l && !open ? 0.13 : 0;
                    if (!learned && !open && !calm && ready && l.i < 3) {
                        const a = igT - 4 - l.i * 2.6;
                        const b = a < 0 ? -1 : a % 9;
                        if (b >= 0 && b < 1.7) w = Math.max(w, 0.36 * smooth(0, 0.5, b) * (1 - smooth(1.0, 1.7, b)));
                    }
                    l.pk = open === l ? l.pk * 0.8 : mix(l.pk, w, 1 - Math.pow(0.84, k));
                    if (l.pk < 0.004) l.pk = 0;
                }
                l.pp = mix(l.pp, open === l ? 0 : 1, 1 - Math.pow(0.86, k));
                // nobody flies before it is out of the water
                l.go = l.st !== 1 ? 0 : calm ? 1 : Math.min(1, l.go + (l.tm > 0.85 ? ds / 1.1 : 0));
                // flight: slowly off the water, then up on the wind until it leaves the frame
                const fly = calm ? 0 : clamp((lift - (l.big ? l.i * 0.035 : l.rd * 0.2)) / 0.76) * smooth(0, 1, l.go),
                    up = fly * fly * (1.7 - 0.7 * fly),
                    sway = Math.min(1, fly * 4),
                    bob = calm ? 0 : Math.sin(t * 1.05 + l.ph) * l.h * 0.012;
                l.f = fly;
                l.x =
                    l.bx +
                    l.ox +
                    (calm ? 0 : Math.sin(t * 0.35 + l.ph) * l.h * 0.02) +
                    up * W * (0.05 + 0.07 * Math.sin(l.ph * 3)) +
                    Math.sin(fly * 5 + l.ph) * W * 0.022 * sway +
                    (calm ? 0 : Math.sin(t * 0.8 + l.ph) * 5 * sway);
                l.y = y0;
                l.sc = mix(1, l.big ? 0.5 : 0.8, up);
                l.alt =
                    (fly > 0 ? 0 : l.oy * -0.2 * (l.dep < 0.05 ? 1 : 0) - l.dep * l.h) +
                    bob +
                    l.h * 0.03 +
                    up * (y0 + l.h * 0.4);
                l.ang =
                    (calm ? 0 : Math.sin(t * 0.8 + l.ph * 2) * 0.022) +
                    clamp(-l.vx * 0.03, -0.2, 0.2) +
                    (l.st === 1 && !calm ? 0.17 * Math.exp(-l.tm * 1.5) * Math.sin(l.tm * 5.2 + l.ph) : 0) -
                    Math.cos(fly * 5 + l.ph) * 0.07 * sway;
                l.fa = calm
                    ? (l.dep < 0.5 ? smooth(0.12, 0.4, E) : 0) * (1 - smooth(0, 0.2, lift))
                    : under *
                      level *
                      (l.hide ? smooth(0.05, 0.3, fly) : 1) *
                      // the ones that did not make it before the next section just go out
                      (1 - smooth(0.6, 0.95, lift) * (1 - l.go));
                if (!calm) {
                    const Y = l.y - l.alt;
                    if (!l.air && fly > 0 && l.alt > l.h * 0.12) {
                        l.air = 1;
                        l.wet = l.big ? 1.8 : 0;
                        if (l.big) splash(l.x, l.y, 9, 120, '255,206,146');
                        else drop(l.x, l.y - wl, 0.012, 0.3);
                    } else if (l.air && fly === 0) {
                        l.air = 0;
                        if (l.big) splash(l.x, y0, 12, 170, '255,206,146');
                    }
                    if (l.wet > 0) {
                        l.wet -= dt;
                        if (l.alt > 6 && fly < 0.4 && Math.random() < l.wet * 0.5 * k)
                            drip(l.x + (Math.random() - 0.5) * l.w * l.sc * 0.9, Y, l.y);
                    }
                    if (fly > 0.02 && fly < 0.95 && Math.random() < (l.big ? 0.12 : 0.02) * k)
                        sparks(l.x, Y - l.h * l.sc * 0.3, 1, 22);
                }
                if (l.big) {
                    const vis = ready && l.st === 1 && (calm || l.tm > 0.6);
                    put(l.el, 'visibility', vis ? 'visible' : 'hidden');
                    // the button is invisible: following every breath of the lantern would only repaint the screen
                    const ex = l.x - l.w / 2,
                        ey = l.y - l.h * 1.08;
                    if (vis && !(Math.hypot(ex - l.ex, ey - l.ey) < 6)) {
                        l.ex = ex;
                        l.ey = ey;
                        put(l.el, 'transform', `translate(${ex.toFixed(1)}px,${ey.toFixed(1)}px)`);
                    }
                } else if (ready && !open && !l.hide) {
                    const q = Math.hypot(l.x - mouse.x, l.y - l.h * 0.5 - mouse.y);
                    if (q < nd) {
                        nd = q;
                        near = l;
                    }
                }
            }
        else for (const l of L) if (l.big) put(l.el, 'visibility', 'hidden');
        if (
            near &&
            !L.some((l) => l.big && Math.abs(l.x - mouse.x) < l.w / 2 && mouse.y < l.y && mouse.y > l.y - l.h)
        ) {
            if (tag.textContent !== near.n) tag.textContent = near.n;
            put(
                tag,
                'transform',
                `translate(${clamp(near.x, 64, W - 64).toFixed(1)}px,${(near.y - near.h - 14).toFixed(1)}px) translate(-50%,-100%)`,
            );
            put(tag, 'opacity', '1');
        } else put(tag, 'opacity', '0');
        // bottle
        const r = ab.r;
        if (r < 0.4 && noteOn) closeNote();
        // st: 0 under water, 1 surfacing or afloat, 2 being pulled down. dep: depth in bottle lengths, below 0 it jumps out
        const by = wl + B.d * D;
        B.tm += dt;
        if (B.st === 0 && r > 0.62) {
            B.st = 1;
            B.tm = 0;
            B.dep = 1.05;
            B.vd = -1.2;
            B.ang = 1.45;
            B.hit = 0;
            B.ox = B.vx = 0;
        } else if (B.st === 1 && r < 0.55 && B.tm > 0.25) {
            B.st = 2;
            B.tm = 0;
            B.vd = -0.75;
            B.hit = 0;
        }
        if (calm) {
            B.dep = r > 0.55 ? 0 : 1.2;
            B.ang = 0.15;
            B.st = r > 0.55 ? 1 : 0;
            B.a = B.st;
        } else if (B.st === 1) {
            B.vd += (-B.dep * 46 - B.vd * (B.dep > 0 ? 3.2 : 4.6)) * dt;
            B.dep += B.vd * dt;
            if (!B.hit && B.dep < 0.42) {
                B.hit = 1;
                splash(B.x, by, 26, 330);
            }
            if (B.hit === 1 && B.vd > 0 && B.tm > 0.35) {
                B.hit = 2;
                splash(B.x, by, 10, 150);
            }
            B.ang = mix(
                B.ang,
                0.15 + Math.sin(t * 0.9) * 0.045 + clamp(B.vx * 0.04, -0.2, 0.2),
                1 - Math.pow(B.hit ? 0.935 : 1, k),
            );
            B.a = 1;
        } else if (B.st === 2) {
            B.vd += (B.tm < 0.12 ? 0 : 16) * dt;
            B.dep += B.vd * dt;
            B.ang = mix(B.ang, 1.38, 1 - Math.pow(0.86, k));
            if (!B.hit && B.dep > 0.12) {
                B.hit = 1;
                splash(B.x, by, 20, 250);
            }
            if (B.dep > 1.15) {
                B.st = 0;
                B.a = 0;
                drop(B.x, B.d * D, 0.03, 0.8);
            }
        }
        const dx = B.bx + B.ox - mouse.x,
            dy = by - mouse.y,
            d = Math.hypot(dx, dy * 1.6);
        let ax = -B.ox * 0.008;
        if (d < 130 && !calm && mouse.v > 1.5 && !bb.matches(':hover'))
            ax += (dx / Math.max(d, 1)) * (1 - d / 130) * 0.5;
        B.vx = (B.vx + ax * k) * 0.95 ** k;
        B.ox += B.vx * k;
        B.x = B.bx + B.ox + (calm ? 0 : Math.sin(t * 0.4) * 6);
        B.y = by;
        B.lift = -B.dep * B.w * 0.62 + (calm ? 0 : Math.sin(t * 1.2) * 2.5);
        const up = B.st === 1 && (B.tm > 0.75 || calm);
        if (up !== B.up) bb.classList.toggle('up', (B.up = up));
        if (r > 0.01)
            put(bb, 'transform', `translate(${(B.x - B.w / 2).toFixed(1)}px,${(B.y - B.h * 0.9).toFixed(1)}px)`);
        if (!calm && B.st === 1 && B.tm > 1 && Math.random() < 0.02 * k)
            drop(B.x + (Math.random() - 0.5) * B.w * 0.7, B.d * D, 0.012, 0.1);
        // true while something is on its way up or down, or the paper of a lantern moves
        return (
            (B.st > 0 && B.tm < 3) ||
            (act && (open || igT < 4 || L.some((l) => l.big && (l.st === 2 || l.tm < 3 || l.pk > 0 || l.pp < 0.99))))
        );
    }
    L.filter((l) => l.big).forEach((l) => {
        on(l.el, 'pointerenter', () => {
            hot = l;
            drop(l.bx, l.d * (H - wl), 0.02, -0.25);
        });
        on(l.el, 'pointerleave', () => (hot = null));
    });
    function render(t, tod, sim, none, calm, time) {
        if (!P || (!act && B.a < 0.01)) return;
        const u = P.u,
            D = H - wl;
        gl.useProgram(P.p);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.uniform2f(u.R, W, H);
        gl.uniform2f(u.C, ...X.frameBox());
        gl.uniform1f(u.D, D);
        gl.uniform1f(u.t, t);
        gl.uniform1f(u.amb, calm ? 0 : 1);
        gl.uniform1f(u.night, 1 - smooth(0.55, 0.85, tod));
        gl.uniform1f(u.simOn, sim ? 1 : 0);
        gl.uniform2f(u.sp, 1 / ((sim && sim.nx) || 1), 1 / ((sim && sim.ny) || 1));
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, sim ? sim.t : none);
        gl.uniform1i(u.S, 0);
        gl.activeTexture(gl.TEXTURE1);
        gl.uniform1i(u.L, 1);
        const one = (o, w, h, alt, fa, kind, tx) => {
            gl.bindTexture(gl.TEXTURE_2D, tx ? tx.t : none);
            gl.uniform1f(u.hasL, tx ? 1 : 0);
            gl.uniform1f(u.lod, tx ? Math.max(0, Math.log2(tx.w / (w * X.dpr())) - 0.2) : 0);
            gl.uniform2f(u.B, o.x, H - o.y);
            gl.uniform2f(u.sz, w, h);
            gl.uniform1f(u.alt, alt);
            gl.uniform1f(u.fade, fa);
            gl.uniform1f(u.kind, kind);
            gl.uniform1f(u.ang, o.ang);
            gl.uniform1f(u.glow, o.gl || 0);
            gl.uniform1f(u.paper, o.pp ?? 1);
            gl.uniform1f(u.pk, o.pk || 0);
            gl.uniform1f(u.seed, o.seed || 0);
            gl.uniform2f(
                u.ext,
                kind ? w * 0.7 : w * (X.lite ? 1.8 : 2.3),
                kind ? w * 1.25 : h * 2.5 + Math.max(0, alt) * 1.9,
            );
            gl.drawArrays(gl.TRIANGLES, 0, 6);
        };
        if (act) for (const l of L) if (l.fa > 0.004) one(l, l.w * l.sc, l.h * l.sc, l.alt, l.fa, 0, l.tx);
        if (B.a > 0.01) one(B, B.w, B.w / 3, B.lift, B.a, 1, noteOn ? T.b0 : T.b1);
        gl.disable(gl.BLEND);
    }
    /* a lantern in front of the boat hides that part of it */
    function cover(x0, x1) {
        if (!act) return '';
        let a = 0,
            b = 0;
        const w = x1 - x0;
        for (const l of L)
            if (l.big && l.fa > 0.5 && l.f === 0 && l.dep < 0.4 && l.y - l.h < wl) {
                const s = l.x - l.w / 2 + 3,
                    e = l.x + l.w / 2 - 3;
                if (s < x1 && e > x0) {
                    if (s <= x0) a = Math.max(a, e - x0);
                    else b = Math.max(b, x1 - s);
                }
            }
        return a || b ? `inset(-20px ${b.toFixed(1)}px -20px ${a.toFixed(1)}px)` : '';
    }
    relabel();
    return {
        cover,
        layout,
        redraw,
        relabel,
        setNote,
        step,
        render,
        closeAll() {
            closePaper();
            closeNote();
        },
        destroy() {
            added.forEach((e) => e.remove());
            $$('.paper').forEach((e) => e.remove());
        },
    };
}
