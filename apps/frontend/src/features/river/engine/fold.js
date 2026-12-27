/** The letter that folds into a boat: sheet, half, hat, boat. */
export function makeFold({ clamp, mix, cv }) {
    const x = cv.getContext('2d');
    let job = null;
    const ez = (v) => {
        v = clamp(v);
        return v * v * (3 - 2 * v);
    };
    const pol = (pts, f, edge = 0.12) => {
        x.beginPath();
        pts.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])));
        x.closePath();
        x.fillStyle = f;
        x.fill();
        x.strokeStyle = `rgba(20,60,74,${edge})`;
        x.lineWidth = 1;
        x.stroke();
    };
    const refl = (p, a, b, th) => {
        const dx = b[0] - a[0],
            dy = b[1] - a[1],
            l = dx * dx + dy * dy,
            u = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l,
            m = [a[0] + dx * u, a[1] + dy * u],
            c = Math.cos(th);
        return [m[0] + (p[0] - m[0]) * c, m[1] + (p[1] - m[1]) * c];
    }; // turn a point around a crease
    const tone = (v) => {
        const c = [
            [253, 254, 252],
            [178, 200, 206],
        ];
        return `rgb(${c[0].map((n, i) => Math.round(mix(n, c[1][i], v)))})`;
    };
    const BT = [
        [
            '#ffffff',
            [
                [56, 4],
                [84, 50],
                [28, 50],
            ],
        ],
        [
            '#cfdfe2',
            [
                [56, 4],
                [84, 50],
                [56, 50],
            ],
        ],
        [
            '#f6faf9',
            [
                [2, 42],
                [28, 50],
                [84, 50],
                [110, 42],
                [88, 76],
                [24, 76],
            ],
        ],
        [
            '#dbe7e8',
            [
                [56, 50],
                [84, 50],
                [110, 42],
                [88, 76],
                [56, 76],
            ],
        ],
        [
            '#a9c1c7',
            [
                [28, 50],
                [56, 60],
                [84, 50],
                [56, 50],
            ],
        ],
    ];
    function start(r, to, done) {
        const d = Math.min(devicePixelRatio || 1, 2);
        cv.width = innerWidth * d;
        cv.height = innerHeight * d;
        cv.style.height = innerHeight + 'px';
        cv.style.visibility = 'visible';
        job = { r, to, done, t: performance.now(), d };
    }
    function step(now) {
        if (!job) return;
        const { r, to, d } = job,
            t = (now - job.t) / 1000;
        x.setTransform(d, 0, 0, d, 0, 0);
        x.clearRect(0, 0, innerWidth, innerHeight);
        const s0 = ez(t / 0.32),
            f1 = ez((t - 0.22) / 0.48) * Math.PI,
            f2 = ez((t - 0.72) / 0.42) * Math.PI,
            f3 = ez((t - 1.14) / 0.34) * Math.PI,
            f4 = clamp((t - 1.5) / 0.5),
            f5 = clamp((t - 2.0) / 0.34);
        const w = mix(r.w, Math.min(r.w, r.h * 0.72), s0),
            h = r.h,
            hh = h / 2,
            a = hh * 0.7 > w / 2 ? w / 2 : hh * 0.7; // a: depth of the corner folds
        const hatW = w,
            k = mix(1, Math.min(1, 150 / hatW), ez((t - 0.7) / 1.2)),
            cx = mix(r.x + r.w / 2, to.x, ez((t - 0.6) / 1.3)),
            cy0 = r.y + h / 2,
            cy = mix(cy0, to.y - 58, ez((t - 0.6) / 1.3));
        x.save();
        x.translate(cx, cy);
        if (f4 < 0.5) {
            const sq = Math.cos((ez(f4 * 2) * Math.PI) / 2);
            x.scale(k * Math.max(sq, 0.02), k);
            x.rotate(Math.sin(clamp(t / 1.6) * 3.14) * -0.035);
            x.shadowColor = 'rgba(8,50,66,.35)';
            x.shadowBlur = 30;
            x.shadowOffsetY = 16;
            const L = -w / 2,
                R = w / 2;
            if (f1 <= 0 || f1 < Math.PI) {
                pol(
                    [
                        [L, 0],
                        [R, 0],
                        [R, hh],
                        [L, hh],
                    ],
                    tone(0),
                );
                x.shadowColor = 'transparent';
                const c = Math.cos(f1),
                    y = -hh * c,
                    ins = Math.sin(f1) * w * 0.045;
                pol(
                    [
                        [L, 0],
                        [R, 0],
                        [R + ins, y],
                        [L - ins, y],
                    ],
                    tone(c > 0 ? 0.35 * Math.sin(f1) : 0.12 + 0.35 * Math.sin(f1)),
                );
            } else {
                const A = [0, 0],
                    lp = [L, a * 1.0],
                    rp = [R, a * 1.0];
                if (f2 < Math.PI * 0.999) {
                    pol([A, rp, [R, hh], [L, hh], lp], tone(0));
                    x.shadowColor = 'transparent';
                    for (const [q, p] of [
                        [[L, 0], lp],
                        [[R, 0], rp],
                    ])
                        pol(
                            [A, p, refl(q, A, p, f2)],
                            tone(f2 < 1.57 ? 0.4 * Math.sin(f2) : 0.16 + 0.3 * Math.sin(f2)),
                            0.2,
                        );
                } else {
                    pol([A, rp, [R, a], [L, a], lp], tone(0));
                    x.shadowColor = 'transparent';
                    for (const [q, p] of [
                        [[L, 0], lp],
                        [[R, 0], rp],
                    ])
                        pol([A, p, refl(q, A, p, Math.PI)], tone(0.16), 0.2);
                    const b = hh - a,
                        c = Math.cos(f3),
                        ins = Math.sin(f3) * w * 0.03;
                    pol(
                        [
                            [L, a],
                            [R, a],
                            [R + ins, a + b * c],
                            [L - ins, a + b * c],
                        ],
                        tone(c > 0 ? 0.35 * Math.sin(f3) : 0.08 + 0.3 * Math.sin(f3)),
                        0.2,
                    );
                }
            }
        } else {
            const o = ez(f4 * 2 - 1),
                pop = 1 + Math.sin(clamp((t - 1.75) / 0.5) * 3.14) * 0.14,
                fall = f5 * f5;
            x.translate(0, fall * 38);
            x.scale(mix(0.02, 1, o) * pop * 1.0, pop);
            x.shadowColor = 'rgba(8,50,66,.25)';
            x.shadowBlur = 16;
            x.shadowOffsetY = 10;
            BT.forEach(([c, p], i) => {
                pol(
                    p.map((q) => [q[0] - 56, q[1] - 40]),
                    c,
                    0,
                );
                x.shadowColor = 'transparent';
            });
        }
        x.restore();
        if (f5 >= 1) {
            const f = job.done;
            job = null;
            cv.style.visibility = 'hidden';
            f();
        }
    }
    return { start, step };
}
