export function drawBank() {
    // far bank: castle on the hill, roofs, and the stone bridge. Red channel = lit windows
    const c = document.createElement('canvas');
    c.width = 2400;
    c.height = 360;
    const x = c.getContext('2d', { willReadFrequently: true }),
        b = 360;
    let sd = 7;
    const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    const ink = '#000',
        lamp = '#f00',
        poly = (...p) => {
            x.beginPath();
            p.forEach((q, i) => (i ? x.lineTo(...q) : x.moveTo(...q)));
            x.fill();
        };
    x.fillStyle = ink;
    const g = (a, m, s, h) => h * Math.exp(-(((a - m) / s) ** 2)),
        top = (a) =>
            b -
            44 -
            g(a, 560, 330, 120) -
            g(a, 1650, 420, 34) -
            g(a, 2300, 260, 60) -
            5 * Math.sin(a * 0.019) -
            3 * Math.sin(a * 0.051);
    x.beginPath();
    x.moveTo(0, b);
    for (let a = 0; a <= 2400; a += 5) x.lineTo(a, top(a));
    x.lineTo(2400, b);
    x.fill();
    const house = (a, w, h, p, win = 0.35) => {
        const y = top(a + w / 2) - h;
        x.fillStyle = ink;
        x.fillRect(a, y, w, h + 30);
        poly([a - 2, y + 0.5], [a + w * 0.18, y - p], [a + w * 0.82, y - p], [a + w + 2, y + 0.5]);
        if (rnd() < 0.5) x.fillRect(a + w * 0.3, y - p - 6, 3.5, 8);
        x.fillStyle = lamp;
        for (let i = a + 4; i < a + w - 4; i += 7)
            for (let j = y + 5; j < y + h + 8; j += 9) if (rnd() < win * 0.4) x.fillRect(i, j, 2.6, 3.6);
        x.fillStyle = ink;
    };
    const spire = (a, w, h, p, base) => {
        const y = (base ?? top(a + w / 2)) - h;
        x.fillRect(a, y, w, h + 30);
        poly(
            [a - 1.5, y],
            [a + w * 0.32, y - p * 0.45],
            [a + w / 2, y - p],
            [a + w * 0.68, y - p * 0.45],
            [a + w + 1.5, y],
        );
        x.fillRect(a + w / 2 - 0.8, y - p - 9, 1.6, 10);
    };
    for (let a = -10; a < 2400;) {
        const w = 20 + rnd() * 38;
        house(a, w, 8 + rnd() * 20, 6 + rnd() * 9);
        a += w * 0.8;
    }
    for (let i = 0; i < 46; i++) house(30 + rnd() * 1250, 18 + rnd() * 30, 4 + rnd() * 10, 6 + rnd() * 6, 0.5);
    const cy = top(560) - 14; // castle and cathedral
    x.fillRect(350, cy + 4, 420, 60);
    for (let a = 350; a < 770; a += 62) poly([a - 2, cy + 5], [a + 6, cy - 7], [a + 56, cy - 7], [a + 64, cy + 5]);
    x.fillStyle = lamp;
    for (let a = 358; a < 764; a += 10.5) if (rnd() < 0.5) x.fillRect(a, cy + 12, 3, 5);
    x.fillStyle = ink;
    x.fillRect(520, cy - 34, 118, 44);
    poly([516, cy - 33], [528, cy - 54], [630, cy - 54], [642, cy - 33]);
    for (let a = 526; a < 640; a += 14) spire(a, 3, 36, 12, cy);
    spire(506, 13, 58, 40, cy);
    spire(524, 13, 58, 40, cy);
    spire(566, 20, 78, 46, cy);
    spire(690, 9, 26, 24, cy);
    spire(398, 9, 22, 20, cy);
    spire(150, 12, 34, 30);
    spire(1010, 14, 40, 34);
    spire(1032, 14, 40, 34);
    spire(2210, 13, 44, 34);
    // bridge
    const d = b - 62;
    x.fillRect(1180, d, 1220, b - d);
    x.globalCompositeOperation = 'destination-out';
    for (let a = 1228; a < 2400; a += 104) {
        x.beginPath();
        x.ellipse(a + 41, b + 2, 41, 46, 0, 0, 7);
        x.fill();
    }
    x.globalCompositeOperation = 'source-over';
    for (let a = 1180; a < 2400; a += 104) {
        poly([a - 4, b], [a + 6, b - 34], [a + 42, b - 34], [a + 52, b]);
        x.fillRect(a + 18, d - 7, 12, 8);
        poly([a + 19, d - 6], [a + 20, d - 20], [a + 22, d - 26], [a + 26, d - 26], [a + 28, d - 20], [a + 30, d - 6]);
        x.beginPath();
        x.arc(a + 24, d - 28, 2.8, 0, 7);
        x.fill();
        x.fillRect(a + 75, d - 17, 1.8, 18);
        x.fillStyle = lamp;
        x.beginPath();
        x.arc(a + 76, d - 19, 3.4, 0, 7);
        x.fill();
        x.fillStyle = ink;
    }
    x.fillRect(1168, d - 66, 46, 90);
    poly([1164, d - 64], [1174, d - 104], [1181, d - 112], [1201, d - 112], [1208, d - 104], [1218, d - 64]);
    for (const a of [1164, 1211]) spire(a, 7, 20, 20, d - 56);
    x.fillStyle = lamp;
    x.fillRect(1187, d - 46, 8, 12);
    return c;
}
