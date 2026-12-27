import { forget, put } from './dom';
import { tintOf } from './gl';

/** How long the page holds the envelopes while the camera turns, in screens. The same number is in river.css. */
const RUN = 0.66;

/**
 * All projects: envelopes scattered on the water, seen from above. On a wide screen they lie on the plane of the
 * river and this file moves each of them. On a phone they are a part of the page. The page holds them in place while
 * the camera looks down (position: sticky), then the browser scrolls them. Nothing here follows the scroll.
 */
export function makePost({ $, $$, on, clamp, mix, smooth, drop }) {
    const field = $('.field'),
        stage = $('.all'),
        pokes = [];
    let flat = false, // a phone: envelopes lie in the page
        openY = 0,
        fieldTop = 0,
        fieldLeft = 0,
        sunk = false,
        sunkAt = -1e4;
    let env = [];
    const heads = $$('.all h2');
    let W = 1,
        H = 1,
        S = 200,
        EH = 130,
        over = 0,
        open = null,
        tIn = 0,
        tOut = 0,
        top = 0;
    const rgb = (g, k) => `rgb(${g.map((v) => Math.round(Math.min(1, v * k + 0.04) * 255))})`;
    let sd = 29;
    const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 5; i++) rnd();
    $$('.env', field).forEach((el, i) => {
        const stamp = $('.stamp img', el);
        if (stamp) {
            const paint = () => {
                const g = tintOf(stamp);
                el.style.setProperty('--in', rgb(g, 0.9));
                el.style.setProperty('--in2', rgb(g, 0.62));
            };
            on(stamp, 'load', paint);
            if (stamp.complete && stamp.naturalWidth) paint();
        }
        const e = {
            el,
            i,
            x: 0,
            y: 0,
            ox: 0,
            oy: 0,
            vx: 0,
            vy: 0,
            o: 0,
            ph: rnd() * 6.3,
            jx: rnd() * 2 - 1,
            jy: rnd() * 2 - 1,
            jr: (rnd() < 0.5 ? -1 : 1) * (4 + rnd() * 11),
            js: 0.95 + rnd() * 0.12,
            tx: 0,
            ty: 0,
            who: $('.who', el),
        };
        env.push(e);
        el.style.setProperty('--rot', (e.jr * 0.24).toFixed(2) + 'deg');
        el.style.setProperty('--i', i % 6);
        on(el, 'pointerenter', (v) => {
            if (v.pointerType !== 'mouse') return;
            clearTimeout(tOut);
            clearTimeout(tIn);
            tIn = setTimeout(() => set(e), 45);
        });
        on(el, 'pointerleave', (v) => {
            if (v.pointerType !== 'mouse') return;
            clearTimeout(tIn);
            clearTimeout(tOut);
            tOut = setTimeout(() => {
                if (open === e && !el.contains(document.activeElement)) set(null);
            }, 140);
        });
        on(el, 'pointerup', (v) => {
            if (v.pointerType !== 'mouse' && !v.target.closest('a,.who')) set(open === e ? null : e);
        });
        on(e.who, 'click', (v) => {
            if (v.pointerType === 'mouse') set(e);
            else set(open === e ? null : e);
        });
        on(el, 'focusin', (v) => {
            if (v.target.matches(':focus-visible')) set(e);
        });
        on(el, 'focusout', (v) => {
            if (open === e && !el.contains(v.relatedTarget) && !el.matches(':hover')) set(null);
        });
    });
    on(window, 'pointerdown', (v) => {
        if (open && !v.target.closest('.env')) set(null);
    });
    on(window, 'keydown', (v) => {
        if (v.key === 'Escape' && open) {
            open.who.focus({ preventScroll: true });
            set(null);
        }
    });
    const loadImages = (el) =>
        $$('img[data-src]', el).forEach((m) => {
            if (!m.getAttribute('src')) m.src = m.dataset.src;
        });
    // the stamp when the envelope comes near, the picture in the letter when it is opened
    const near = new IntersectionObserver(
        (seen) => {
            if (!flat) return;
            for (const s of seen)
                if (s.isIntersecting) {
                    loadImages($('.stamp', s.target));
                    near.unobserve(s.target);
                }
        },
        { rootMargin: '100% 0px' },
    );
    /** Where the opened envelope goes, so that the whole letter is on the screen. */
    function aim(e) {
        const f = field.getBoundingClientRect(),
            x = f.x + e.el.offsetLeft + S / 2,
            y = f.y + e.el.offsetTop + EH / 2,
            os = Math.max(1.1, Math.min(350, W - 36) / S),
            lo = 20 + (S * 0.93 + EH / 2) * os,
            ty = clamp(y, lo, Math.max(lo, innerHeight - (EH / 2) * os - 20));
        e.x = x;
        e.y = y;
        openY = scrollY;
        for (const [n, v] of [
            ['--tx', (W / 2 - x).toFixed(1) + 'px'],
            ['--ty', (ty - y).toFixed(1) + 'px'],
            ['--os', os.toFixed(3)],
        ])
            e.el.style.setProperty(n, v);
    }
    function set(e) {
        if (open === e) return;
        if (e && flat) {
            loadImages(e.el);
            aim(e);
        }
        if (open) {
            open.el.classList.remove('open');
            open.who.setAttribute('aria-expanded', false);
            ring(open, 0.3);
        }
        open = e;
        field.classList.toggle('busy', !!e);
        if (e) {
            e.el.classList.add('open');
            e.who.setAttribute('aria-expanded', true);
            ring(e, -0.55);
            poke(e.x, e.y, 1.6);
        }
    }
    field.classList.remove('busy');
    let sink = 0,
        loaded = false;
    const ring = (e, s) => {
        for (let a = 0; a < 6.2; a += 0.9)
            drop(e.x + Math.cos(a) * S * 0.46, e.y + Math.sin(a) * EH * 0.46 - sink, 0.016, s);
    };
    function poke(x, y, a) {
        pokes.push({ x, y, a, t: performance.now() });
        if (pokes.length > 14) pokes.shift();
    }
    function layout(w, h) {
        W = w;
        H = h;
        if (flat !== W < 760) {
            flat = W < 760;
            set(null);
            stage.classList.remove('sunk');
            for (const el of [field, ...heads]) {
                el.style.cssText = '';
                forget(el);
            }
            for (const e of env) {
                for (const p of ['transform', 'z-index', 'opacity', 'filter', 'mask-image', 'pointer-events'])
                    e.el.style.removeProperty(p);
                e.el.style.removeProperty('-webkit-mask-image');
                e.el.style.removeProperty('--z');
                e.el.style.removeProperty('--o');
                if (flat) near.observe(e.el);
                else near.unobserve(e.el);
            }
        }
        if (flat) {
            S = Math.floor(Math.min((W - 36 - 14) / 2, 260));
            EH = S * 0.66;
            field.style.setProperty('--w', S + 'px');
            fieldTop = field.offsetTop;
            fieldLeft = field.offsetLeft;
            // close to the camera plane the perspective breaks, and these are off the screen anyway
            for (const e of env) e.el.classList.toggle('far', fieldTop + e.el.offsetTop > H * 1.25);
            return null;
        }
        const n = env.length,
            cols = W < 1050 ? 3 : n > 8 ? 5 : 4,
            pad = Math.max(W * 0.04, 18);
        S = cols > 4 ? clamp(W * 0.162, 150, 250) : clamp(W * 0.2, 180, 310);
        EH = S * 0.66;
        top = Math.max(150, H * 0.235);
        const rows = Math.ceil(env.length / cols),
            avail = H - top - H * 0.03,
            rh = Math.max(EH * 1.3, avail / rows),
            cw = (W - pad * 2) / cols;
        over = Math.max(0, rh * rows - avail);
        field.style.setProperty('--w', S + 'px');
        env.forEach((e, i) => {
            const r = Math.floor(i / cols),
                c = i % cols,
                last = r === rows - 1 ? ((cols * rows - env.length) * cw) / 2 : 0,
                fx = Math.max(0, (cw - S) / 2 + S * 0.05),
                fy = Math.max(4, (rh - EH) / 2);
            e.hx = pad + cw * (c + 0.5) + last + e.jx * Math.min(fx, S * 0.15);
            e.hy =
                top +
                rh * (r + 0.5) +
                e.jy * Math.min(fy * 0.8, EH * 0.26) +
                (c % 2 ? 1 : -1) * Math.min(fy * 0.4, EH * 0.12);
        });
        return 2.45 * H + over;
    }
    /**
     * On a phone the envelopes sink first and only then the view goes up. On the way back the view goes down first and
     * then they come up. True while the camera has to wait.
     */
    function hold(sec, c, now, tilt, still) {
        if (!flat) return false;
        const past = c > sec.a + sec.z - H * 0.36;
        if (past && !sunk) {
            sunk = true;
            sunkAt = tilt > 0.5 && !still ? now : -1e4;
        } else if (!past && sunk && (tilt > 0.85 || still || c < sec.a + H)) sunk = false;
        if (still) sunkAt = -1e4;
        return sunk && now - sunkAt < 720;
    }
    function step(sec, c, t, dt, now, calm, wv, tilt, cam, y) {
        if (flat) {
            const end = sunk,
                th = 90 - cam.p * 57.29578,
                turning = !end && th > 0.15 && c < sec.a + H * 2;
            put(field, 'visibility', tilt > 0.03 ? 'visible' : 'hidden');
            put(field, 'opacity', smooth(0.03, 0.16, tilt).toFixed(3));
            for (const e of heads) put(e, 'opacity', end ? '0' : smooth(0.35, 0.85, tilt).toFixed(3));
            // the same camera as the water: envelopes lie on the river and the view goes down to them
            if (turning)
                put(
                    field,
                    'transform-origin',
                    `${W / 2 - fieldLeft}px ${Math.round(H / 2 - fieldTop + Math.max(0, y - sec.a - H * RUN))}px`,
                );
            put(
                field,
                'transform',
                turning
                    ? `perspective(${cam.f}px) translateZ(${cam.f}px) rotateX(${th.toFixed(2)}deg) translateZ(${-cam.f}px)`
                    : 'translateZ(0)',
            );
            if (turning !== field.classList.contains('turning')) field.classList.toggle('turning', turning);
            if (end !== stage.classList.contains('sunk')) stage.classList.toggle('sunk', end);
            const live = !end && tilt > 0.6;
            if (live !== stage.classList.contains('reach')) stage.classList.toggle('reach', live);
            if (open && (!live || Math.abs(y - openY) > H * 0.6)) set(null);
            return;
        }
        const k = dt * 60,
            X = clamp((c - (sec.a + sec.z - H * 1.12)) / (H * 0.46)),
            pan = clamp((c - sec.a - H * 0.85) / Math.max(1, over * 0.9)) * over;
        sink = wv;
        if (!loaded && c > sec.a - H * 2.5) {
            loaded = true;
            loadImages(field);
        }
        const show = tilt > 0.12 && sec.r > 0.002;
        field.style.visibility = show ? '' : 'hidden';
        if (!show) {
            if (open) set(null);
            return;
        }
        if ((X > 0.03 || tilt < 0.9) && open) set(null);
        for (const e of heads) e.style.opacity = X > 0 ? (1 - smooth(0.25, 0.8, X)).toFixed(3) : '';
        // the field is a plane on the river seen by the same camera as the water
        const th = 90 - cam.p * 57.29578;
        field.style.transform =
            th < 0.15
                ? 'none'
                : `perspective(${cam.f}px) translateZ(${cam.f}px) rotateX(${th.toFixed(3)}deg) translateZ(${-cam.f}px)`;
        const os = Math.max(1.1, Math.min(350, W - 36) / S),
            up = S * 0.93,
            n = env.length;
        for (const e of env) {
            const so = ((e.i * 7) % n) / n,
                z = calm ? (X > 0.5 ? 1 : 0) : clamp((X - so * 0.45) / 0.55); // z: how deep it has sunk
            if (z > 0.02 && !e.wet) {
                e.wet = 1;
                ring(e, -0.5);
            } else if (z < 0.02 && e.wet) {
                e.wet = 0;
                ring(e, 0.4);
            }
            let ax = -e.ox * 0.012,
                ay = -e.oy * 0.012;
            if (open && open !== e) {
                const dx = e.hx - open.hx,
                    dy = e.hy - open.hy,
                    d = Math.hypot(dx, dy) || 1,
                    f = Math.max(0, 1 - d / (S * 2.1));
                ax += (dx / d) * f * 0.9;
                ay += (dy / d) * f * 0.7;
            }
            let gx = 0,
                gy = 0;
            if (!calm)
                for (const p of pokes) {
                    const age = (now - p.t) / 1000,
                        dx = e.x - p.x,
                        dy = e.y - p.y,
                        d = Math.hypot(dx, dy) || 1,
                        fr = (d - age * 330) / 70,
                        g = p.a * Math.exp(-fr * fr) * Math.exp(-age * 1.5);
                    gx += (dx / d) * g;
                    gy += (dy / d) * g;
                }
            ax += gx * 0.1;
            ay += gy * 0.1;
            e.vx = (e.vx + ax * k) * 0.93 ** k;
            e.vy = (e.vy + ay * k) * 0.93 ** k;
            e.ox += e.vx * k;
            e.oy += e.vy * k;
            e.tx = mix(e.tx, gy * 11, Math.min(1, 0.2 * k));
            e.ty = mix(e.ty, -gx * 11, Math.min(1, 0.2 * k));
            e.o = mix(e.o, open === e ? 1 : 0, 1 - Math.pow(open === e ? 0.7 : 0.74, k));
            if (e.o < 0.002) e.o = 0;
            const o = e.o,
                sw = calm ? 0 : 1;
            const sx = e.hx + e.ox + Math.sin(t * 0.31 + e.ph) * 6 * sw,
                sy = e.hy + e.oy - pan + Math.cos(t * 0.27 + e.ph * 1.7) * 5 * sw;
            e.x = sx;
            e.y = sy;
            const sc = mix(e.js * mix(1, 0.74, z * z), os, o),
                hw = (S * os) / 2,
                tx = clamp(sx, hw + 14, W - hw - 14),
                lo = 76 + (up + EH / 2) * os,
                ty = clamp(sy, lo, Math.max(lo, H - (EH / 2) * os - 14));
            const x = mix(sx, tx, o),
                y = mix(sy, ty, o),
                dir = e.jr > 0 ? 1 : -1,
                rot = (e.jr + z * dir * 16 + Math.sin(t * 0.42 + e.ph * 2.3) * 2 * sw) * (1 - o),
                rx = (e.tx + Math.sin(t * 0.9 + e.ph) * 3 * sw + z * 24) * (1 - o),
                ry = (e.ty + Math.cos(t * 0.8 + e.ph * 1.3) * 3 * sw - z * dir * 30) * (1 - o);
            e.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
            e.el.style.zIndex = open === e ? 60 : o > 0.03 ? 50 : e.i;
            e.el.style.setProperty('--o', o.toFixed(3));
            // water closes over it from one corner, then it fades with depth
            if (z > 0 || e.zz) {
                e.zz = z > 0;
                const st = e.el.style,
                    m = z * 175 - 45;
                st.setProperty('--z', z.toFixed(3));
                st.opacity = (1 - smooth(0.62, 1, z)).toFixed(3);
                st.filter = z > 0.02 ? `blur(${(z * z * 5).toFixed(2)}px)` : '';
                const g =
                    z > 0.001 ? `linear-gradient(${dir > 0 ? 125 : 235}deg,rgb(0 0 0/.34) ${m}%,#000 ${m + 38}%)` : '';
                st.webkitMaskImage = st.maskImage = g;
                st.pointerEvents = z > 0.05 ? 'none' : '';
            }
            if (!calm && o < 0.1 && !z && Math.random() < 0.006 * k)
                drop(
                    sx + (Math.random() - 0.5) * S * 0.9,
                    sy + (Math.random() < 0.5 ? -1 : 1) * EH * 0.5 - wv,
                    0.011,
                    0.1,
                );
        }
    }
    return {
        layout,
        hold,
        step,
        poke,
        close() {
            set(null);
        },
        destroy() {
            near.disconnect();
            stage.classList.remove('sunk', 'reach');
        },
    };
}
