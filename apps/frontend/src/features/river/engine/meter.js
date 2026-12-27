/** ?fps in the address: frames per second, the longest frame and script time of the last half second. */
export function makeMeter(root) {
    const box = document.createElement('div');
    box.style.cssText =
        'position:fixed;z-index:99;left:12px;top:38%;padding:3px 6px;background:#000c;color:#7f7;font:11px/1.35 monospace;white-space:pre;pointer-events:none';
    root.append(box);
    let from = 0,
        last = 0,
        n = 0,
        worst = 0,
        script = 0;
    return (now, ms, note) => {
        if (last) worst = Math.max(worst, now - last);
        last = now;
        script = Math.max(script, ms);
        n++;
        if (now - from < 500) return;
        box.textContent = `${Math.round((n * 1000) / (now - from))} fps  max ${Math.round(worst)}\njs ${script.toFixed(0)}  ${note}`;
        from = now;
        n = worst = script = 0;
    };
}
