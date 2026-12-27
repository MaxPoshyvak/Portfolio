import { glKit } from './gl';
import { SPRAY_FS, SPRAY_VS } from './shaders';

const SIZE = 9, // x y, stroke x y, r g b a, radius
    MOST = 400;

/** Draws sparks and drops into the picture of the water, all in one call: a second canvas is too much for a phone. */
export function makeSpray(gl) {
    const P = glKit(gl).build(SPRAY_VS, SPRAY_FS),
        data = new Float32Array(SIZE * MOST),
        vao = gl.createVertexArray(),
        buffer = gl.createBuffer(),
        old = gl.getParameter(gl.ARRAY_BUFFER_BINDING);
    let n = 0;
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);
    [
        ['a', 2, 0],
        ['s', 2, 2],
        ['c', 4, 4],
        ['r', 1, 8],
    ].forEach(([name, size, from]) => {
        const at = gl.getAttribLocation(P.p, name);
        gl.enableVertexAttribArray(at);
        gl.vertexAttribPointer(at, size, gl.FLOAT, false, SIZE * 4, from * 4);
    });
    gl.bindVertexArray(null);
    gl.bindBuffer(gl.ARRAY_BUFFER, old);
    return {
        /** Colours are 0..255, alpha 0..1. */
        add(x, y, sx, sy, r, g, b, alpha, radius) {
            if (n < MOST) data.set([x, y, sx, sy, r / 255, g / 255, b / 255, alpha, radius], SIZE * n++);
        },
        draw(W, H, frame, dpr) {
            if (!n) return;
            gl.useProgram(P.p);
            gl.bindVertexArray(vao);
            gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
            gl.bufferSubData(gl.ARRAY_BUFFER, 0, data, 0, n * SIZE);
            gl.uniform2f(P.u.R, W, H);
            gl.uniform2f(P.u.C, ...frame);
            gl.uniform1f(P.u.D, dpr);
            gl.enable(gl.BLEND);
            gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
            gl.drawArrays(gl.POINTS, 0, n);
            gl.disable(gl.BLEND);
            gl.bindVertexArray(null);
            gl.bindBuffer(gl.ARRAY_BUFFER, old);
            n = 0;
        },
    };
}
