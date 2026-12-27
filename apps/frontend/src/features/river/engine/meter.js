/**
 * ?test in the address: the page scrolls the skills by itself, each time without one part, and shows how smooth it was.
 * The last row is for a finger: it counts while somebody scrolls the skills after the test.
 */
const PARTS = [
    ['all', []],
    ['no lanterns', ['lanterns']],
    ['no water', ['water']],
    ['no ripples', ['sim']],
    ['no sparks', ['sparks']],
    ['no colours', ['colour']],
    ['no html', ['dom']],
    ['no picture', ['lanterns', 'water', 'sim']],
    ['sharp x0.5', ['sharp']],
    ['all again', []],
];

export function makeMeter(root, off, place, setSharp) {
    const box = document.createElement('div');
    box.style.cssText =
        'position:fixed;z-index:99;left:12px;top:130px;padding:6px 8px;background:#000d;color:#8f8;font:12px/1.45 monospace;white-space:pre;pointer-events:none;visibility:visible';
    root.append(box);
    const rows = [];
    let row = null,
        last = 0,
        painted = 0,
        lastY = 0;
    const print = (state) => {
        const line = (r) => {
            const s = r.gaps.reduce((a, b) => a + b, 0) || 1,
                n = r.gaps.length || 1;
            return [
                r.name.padEnd(11),
                String(Math.round((r.gaps.length * 1000) / s)).padStart(4),
                String(Math.round(Math.max(0, ...r.gaps))).padStart(5),
                (r.js / n).toFixed(1).padStart(6),
                (r.gl / n).toFixed(1).padStart(6),
            ].join('');
        };
        box.textContent = [state, 'part        fps  max    js    gl', ...rows.map(line)].join('\n');
    };
    const wait = (ms) => new Promise((r) => setTimeout(r, ms)),
        dom = [...root.querySelectorAll('header, .boat, .stage.skills')];
    async function run() {
        await wait(2500);
        for (const [name, parts] of PARTS) {
            const [from, to] = place();
            scrollTo({ top: from, behavior: 'instant' });
            for (const p of parts) off[p] = true;
            setSharp(off.sharp ? 0.4 : 0.8);
            if (off.dom) dom.forEach((e) => (e.style.display = 'none'));
            await wait(2600);
            rows.push((row = { name, gaps: [], js: 0, gl: 0 }));
            for (const y of [to, from]) {
                scrollTo({ top: y, behavior: 'smooth' });
                await wait(1700);
            }
            row = null;
            for (const p of parts) off[p] = false;
            dom.forEach((e) => (e.style.display = ''));
            print(`test ${rows.length} of ${PARTS.length}, do not touch`);
        }
        setSharp(0.8);
        rows.push((row = { name: 'finger', gaps: [], js: 0, gl: 0, finger: true }));
        print('done: now scroll the skills up and down');
    }
    print('the test starts, do not touch');
    run();
    return (now, js, gl) => {
        const gap = now - last,
            moved = scrollY !== lastY,
            [from, to] = place();
        last = now;
        lastY = scrollY;
        if (!row || gap > 1500) return;
        if (row.finger && (!moved || scrollY < from - 200 || scrollY > to + 200)) return;
        row.gaps.push(gap);
        row.js += js;
        row.gl += gl;
        if (row.finger && now - painted > 1000) {
            painted = now;
            print('done: now scroll the skills up and down');
        }
    };
}
