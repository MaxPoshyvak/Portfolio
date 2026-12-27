const written = new WeakMap();

/** Sets a style only when it changes: a write the browser has to look at on every frame costs even if nothing moves. */
export function put(el, name, value) {
    let was = written.get(el);
    if (!was) written.set(el, (was = {}));
    if (was[name] === value) return;
    was[name] = value;
    el.style.setProperty(name, value);
}

/** The styles of the element were cleared by hand. */
export const forget = (el) => written.delete(el);
