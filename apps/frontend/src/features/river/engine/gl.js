/** Small WebGL helpers. */
export function glKit(gl) {
    function build(vs, fs) {
        const p = gl.createProgram();
        for (const [t, s] of [
            [gl.VERTEX_SHADER, vs],
            [gl.FRAGMENT_SHADER, fs],
        ]) {
            const h = gl.createShader(t);
            gl.shaderSource(h, s);
            gl.compileShader(h);
            if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(h));
            gl.attachShader(p, h);
        }
        gl.bindAttribLocation(p, 0, 'a');
        gl.linkProgram(p);
        const u = {};
        for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) {
            const n = gl.getActiveUniform(p, i).name.replace('[0]', '');
            u[n] = gl.getUniformLocation(p, n);
        }
        return { p, u };
    }
    function tex(src) {
        const t = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, t);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        for (const w of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, w, gl.CLAMP_TO_EDGE);
        return { t, w: src.width, h: src.height };
    }
    return { build, tex };
}

/** The main colour of a picture, made bright enough to light the water. The picture must allow CORS. */
export function tintOf(image) {
    try {
        const c = document.createElement('canvas');
        c.width = c.height = 16;
        const x = c.getContext('2d', { willReadFrequently: true });
        x.drawImage(image, 0, 0, 16, 16);
        const d = x.getImageData(0, 0, 16, 16).data,
            s = [0, 0, 0];
        let n = 0;
        for (let i = 0; i < d.length; i += 4) {
            const [r, g, b] = [d[i], d[i + 1], d[i + 2]],
                w = 0.02 + (Math.max(r, g, b) - Math.min(r, g, b)) / 255;
            s[0] += r * w;
            s[1] += g * w;
            s[2] += b * w;
            n += w;
        }
        const max = Math.max(...s) / n;
        return s.map((v) => (v / n / max) * 0.62);
    } catch {
        return [0.1, 0.3, 0.5];
    }
}
