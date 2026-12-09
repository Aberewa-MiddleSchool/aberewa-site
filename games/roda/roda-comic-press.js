'use strict';

const rodaComicPress = (() => {
  const ns = 'http://www.w3.org/2000/svg';
  const defs = document.createElementNS(ns, 'svg');
  defs.setAttribute('width', '0');
  defs.setAttribute('height', '0');
  defs.setAttribute('aria-hidden', 'true');
  defs.style.position = 'absolute';

  // Repeating offset dots simulate the screen used for a four-color press.
  const screen = 'data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8"><path fill="#2b1c30" d="M0 0a1.2 1.2 0 1 0 .01 0M8 0a1.2 1.2 0 1 0 .01 0M0 8a1.2 1.2 0 1 0 .01 0M8 8a1.2 1.2 0 1 0 .01 0"/><circle cx="4" cy="4" r="1.15" fill="#2b1c30"/></svg>'
  );
  defs.innerHTML = `
    <defs>
      <filter id="roda-comic-press" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB">
        <feColorMatrix in="SourceGraphic" type="saturate" values="1.32" result="inks"/>
        <feComponentTransfer in="inks" result="flats">
          <feFuncR type="discrete" tableValues=".06 .12 .19 .27 .35 .45 .54 .64 .73 .82 .91 1"/>
          <feFuncG type="discrete" tableValues=".055 .105 .17 .25 .33 .42 .52 .62 .71 .81 .89 .97"/>
          <feFuncB type="discrete" tableValues=".095 .145 .21 .29 .365 .44 .52 .60 .68 .76 .85 .90"/>
        </feComponentTransfer>
        <feColorMatrix in="SourceGraphic" type="saturate" values="0" result="luma"/>
        <feConvolveMatrix in="luma" order="3" kernelMatrix="0 -1 0 -1 4 -1 0 -1 0"
          divisor="1" edgeMode="duplicate" preserveAlpha="true" result="edges"/>
        <feComponentTransfer in="edges" result="inkLines">
          <feFuncR type="linear" slope="-3.8" intercept="1.075"/>
          <feFuncG type="linear" slope="-3.8" intercept="1.075"/>
          <feFuncB type="linear" slope="-3.8" intercept="1.075"/>
        </feComponentTransfer>
        <feBlend in="inkLines" in2="flats" mode="multiply" result="lined"/>
        <feColorMatrix in="SourceGraphic" type="matrix" result="shadowMask" values="
          0 0 0 0 0
          0 0 0 0 0
          0 0 0 0 0
          -.30 -.76 -.10 0 .80"/>
        <feImage href="${screen}" x="0" y="0" width="8" height="8" result="dot"/>
        <feTile in="dot" result="dots"/>
        <feComposite in="dots" in2="shadowMask" operator="in" result="tone"/>
        <feBlend in="tone" in2="lined" mode="multiply" result="printed"/>
        <feComposite in="printed" in2="SourceGraphic" operator="in"/>
      </filter>
    </defs>`;
  document.body.prepend(defs);

  const filter = new URL(location.href);
  filter.hash = 'roda-comic-press';
  document.documentElement.style.setProperty('--roda-comic-press', `url("${filter.href}")`);

  const css = document.createElement('style');
  css.textContent = `
    :is(.roda-stage-visual, .fightercard canvas, #winnerportrait img, #loserportrait img, #winnerportrait canvas, #loserportrait canvas,
      #story img, #ending img, #roda-character-gallery img, #our-living-room img, [data-lua-iara-reader] img,
      .campaign-ending-picture, #winnercard, #losercard) {
      filter: var(--roda-comic-press);
    }
    #story .story-bottom { position: relative; z-index: 1; }
    #game { filter: saturate(1.22) contrast(1.12); }
    #game.roda-press-source { opacity: 0; filter: none; }
    #roda-comic-world, #roda-art-hud, #roda-press-dots {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: contain;
      pointer-events: none;
    }
    #roda-press-dots {
      opacity: .25;
      mix-blend-mode: multiply;
      background: radial-gradient(circle at 2px 2px, #2b1c30 0 .65px, transparent 1px) 0 0 / 6px 6px;
    }
    @media print {
      #story .story-bottom { position: relative; z-index: 1; }
    #game { filter: saturate(1.22) contrast(1.12); }
    #game.roda-press-source { opacity: 0; filter: none; }
    #roda-comic-world, #roda-art-hud, #roda-press-dots { display: none; }
    }`;
  document.head.append(css);

  const vertexSource = `
    attribute vec2 position;
    varying vec2 uv;
    void main() {
      uv = position * .5 + .5;
      gl_Position = vec4(position, 0.0, 1.0);
    }`;
  const fragmentSource = `
    precision mediump float;
    uniform sampler2D art;
    uniform vec2 pixel;
    varying vec2 uv;
    const vec3 luma = vec3(.2126, .7152, .0722);
    void main() {
      vec3 original = texture2D(art, uv).rgb;
      float light = dot(original, luma);
      vec3 vivid = clamp(vec3(light) + (original - light) * 1.32, 0.0, .999);
      vec3 flats = floor(vivid * 12.0) / 11.0;
      flats = mix(vec3(.06, .055, .095), vec3(1.0, .97, .90), flats);
      vec2 dx = vec2(pixel.x, 0.0);
      vec2 dy = vec2(0.0, pixel.y);
      float edge = 4.0 * light - dot(luma, texture2D(art, uv + dx).rgb
        + texture2D(art, uv - dx).rgb + texture2D(art, uv + dy).rgb + texture2D(art, uv - dy).rgb);
      vec2 grid = gl_FragCoord.xy * vec2(1.0, -1.0);
      float dots = min(length(mod(grid, 8.0) - 4.0), length(mod(grid + 4.0, 8.0) - 4.0));
      float screening = (1.0 - smoothstep(.55, 1.8, dots)) * max(0.0, .82 - light * 1.19);
      gl_FragColor = vec4(flats * clamp(1.075 - 3.8 * edge, .12, 1.0) * (1.0 - screening * .7), 1.0);
    }`;

  function compile(gl, type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return shader;
  }

  function makePress(gl, canvas) {
    const program = gl.createProgram();
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, vertexSource));
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, fragmentSource));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
    gl.useProgram(program);
    gl.uniform2f(gl.getUniformLocation(program, 'pixel'), 1 / canvas.width, 1 / canvas.height);
    const position = gl.getAttribLocation(program, 'position');
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    return () => {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvas);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
  }

  function makeLayer(id, after, source) {
    const layer = document.createElement('canvas');
    layer.id = id;
    layer.width = source.width;
    layer.height = source.height;
    layer.setAttribute('aria-hidden', 'true');
    after.after(layer);
    return layer;
  }

  function createLayers(canvas) {
    const world = makeLayer('roda-comic-world', canvas, canvas);
    const hud = makeLayer('roda-art-hud', world, canvas).getContext('2d');
    let draw;
    try {
      const gl = world.getContext('webgl', {alpha:false, antialias:false, depth:false, stencil:false});
      if (gl) draw = makePress(gl, canvas);
    } catch {}
    function useFallback() {
      const dots = document.createElement('div');
      dots.id = 'roda-press-dots';
      dots.setAttribute('aria-hidden', 'true');
      world.replaceWith(dots);
      canvas.classList.remove('roda-press-source');
      draw = null;
    }
    if (draw) {
      canvas.classList.add('roda-press-source');
      world.addEventListener('webglcontextlost', useFallback, {once:true});
    } else {
      useFallback();
    }
    return {hud, present() {
      if (!draw) return;
      try {draw();} catch {useFallback();}
    }};
  }

  return {createLayers};
})();
