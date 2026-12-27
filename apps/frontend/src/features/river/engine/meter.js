/**
 * ?test in the address. A finger scrolls from the skills to the photo and back, and each time another part is
 * switched off by itself. The table shows how smooth it was on the way down and on the way back.
 */
const PARTS = [
    ['all', []],
    ['no lanterns', ['lanterns']],
    ['no html', ['dom']],
    ['no url,touch', ['url', 'touch']],
    ['no colours', ['colour']],
    ['no sparks', ['sparks', 'sim']],
    ['no canvas', ['lanterns', 'water', 'sim', 'sparks', 'canvas']],
];

export function makeMeter(root, off, place) {
    const box = document.createElement('div');
    box.style.cssText =
        'position:fixed;z-index:99;left:12px;top:120px;padding:6px 8px;background:#000c;color:#8f8;font:12px/1.4 monospace;white-space:pre;pointer-events:none;visibility:visible';
    root.append(box);
    const rows = [],
        dom = [...root.querySelectorAll('header, .boat, .stage.skills')],
        canvas = root.querySelector('canvas.water');
    let row = null,
        way = 'down',
        last = 0,
        lastY = 0,
        shown = 0;
    const fps = (g) => (g.length ? Math.round((g.length * 1000) / g.reduce((a, b) => a + b, 0)) : '-');
    const print = () => {
        const n = rows.length,
            title = !row
                ? n
                    ? 'DONE. Thank you!'
                    : 'Scroll to the skills'
                : `${n} of ${PARTS.length}: ${way === 'down' ? 'DOWN to the photo' : 'UP to the start of skills'}`;
        box.textContent = [
            title,
            'part         down   up  max   js   gl',
            ...rows.map((r) =>
                [
                    r.name.padEnd(12),
                    String(fps(r.down)).padStart(5),
                    String(fps(r.up)).padStart(5),
                    String(Math.round(Math.max(0, ...r.up))).padStart(5),
                    (r.js / (r.n || 1)).toFixed(1).padStart(5),
                    (r.gl / (r.n || 1)).toFixed(1).padStart(5),
                ].join(''),
            ),
        ].join('\n');
    };
    const next = () => {
        for (const k in off) off[k] = false;
        const part = PARTS[rows.length];
        if (part) {
            for (const p of part[1]) off[p] = true;
            rows.push((row = { name: part[0], down: [], up: [], js: 0, gl: 0, n: 0 }));
        } else row = null;
        way = 'down';
        dom.forEach((e) => (e.style.display = off.dom ? 'none' : ''));
        canvas.style.display = off.canvas ? 'none' : '';
        print();
    };
    print();
    return (now, js, gl) => {
        const gap = now - last,
            y = scrollY,
            moved = y !== lastY,
            [from, to] = place();
        last = now;
        lastY = y;
        if (!rows.length) {
            if (y > from && y < to) next();
            return;
        }
        if (!row) return;
        if (way === 'down' && y > to) {
            way = 'up';
            print();
        } else if (way === 'up' && y < from) return next();
        if (!moved || gap > 1500 || y > to) return;
        row[way].push(gap);
        row.js += js;
        row.gl += gl;
        row.n++;
        if (now - shown > 1000) {
            shown = now;
            print();
        }
    };
}
