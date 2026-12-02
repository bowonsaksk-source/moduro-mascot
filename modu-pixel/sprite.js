/*
 * Modu Pixel: the Hoodie Modu as a terminal-style pixel sprite.
 *   ModuPixel.grid(expression)        -> 2D array of palette keys (null = transparent)
 *   ModuPixel.svg(expression, scale)  -> SVG string (crisp pixels)
 *   ModuPixel.ansi(expression)        -> string for truecolor terminals (half-block characters)
 * expression: 'happy' | 'think' | 'joy' | 'wink' | 'oops' | 'sleepy'
 * Works in the browser (window.ModuPixel) and in Node (require).
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.ModuPixel = api;
})(typeof self !== 'undefined' ? self : this, function () {
  var PAL = {
    k: '#0E1116', i: '#5B6CFF', j: '#3A47C9', u: '#8E9BFF', s: '#161A24',
    g: '#B6F23A', w: '#FFFFFF', c: '#B9C0CC', p: '#FF7A8A', d: '#2A3142'
  };
  var W = 24, H = 26;
  var EXPRESSIONS = ['happy', 'think', 'joy', 'wink', 'oops', 'sleepy'];

  function grid(expression, frame) {
    var e = expression || 'happy', f = frame || 0, g = [], x, y;
    for (y = 0; y < H; y++) { g.push([]); for (x = 0; x < W; x++) g[y].push(null); }
    function set(x, y, c) { if (x >= 0 && y >= 0 && x < W && y < H) g[y][x] = c; }
    function rect(x0, y0, x1, y1, c, cut) {
      for (var yy = y0; yy <= y1; yy++) for (var xx = x0; xx <= x1; xx++) {
        var dx = Math.min(xx - x0, x1 - xx), dy = Math.min(yy - y0, y1 - yy);
        if (cut && dx + dy < cut) continue;
        set(xx, yy, c);
      }
    }
    var up = e === 'joy';
    // antenna: lime module on a stem, leaning right like the Step Up mark
    rect(15, 1, 17, 3, 'g'); set(15, 1, 'w');
    set(15, 4, 'c'); set(15, 5, 'c');
    // hood
    rect(3, 5, 20, 18, 'i', 4);
    for (y = 8; y <= 16; y++) set(20, y, 'j');
    for (x = 7; x <= 16; x++) set(x, 18, 'j');
    set(6, 6, 'u'); set(7, 6, 'u'); set(8, 6, 'u'); set(4, 9, 'u'); set(4, 10, 'u'); set(5, 7, 'u');
    // screen face inside the hood opening
    rect(6, 8, 17, 16, 'd', 2);
    rect(7, 9, 16, 15, 's', 1);
    // hoodie body, pocket, drawstrings
    rect(6, 19, 17, 22, 'i', 1);
    for (y = 19; y <= 22; y++) set(17, y, 'j');
    rect(9, 21, 14, 22, 'j');
    set(10, 19, 'w'); set(10, 20, 'g'); set(13, 19, 'w'); set(13, 20, 'g');
    // arms + hands (raised for joy)
    if (up) { rect(1, 14, 2, 17, 'i'); rect(1, 12, 2, 13, 'w'); rect(21, 14, 22, 17, 'i'); rect(21, 12, 22, 13, 'w'); }
    else { rect(4, 19, 5, 21, 'i'); rect(4, 22, 5, 22, 'w'); rect(18, 19, 19, 21, 'i'); rect(18, 22, 19, 22, 'w'); }
    // boots with lime soles
    rect(7, 23, 10, 23, 'j'); rect(7, 24, 10, 24, 'g');
    rect(13, 23, 16, 23, 'j'); rect(13, 24, 16, 24, 'g');

    // outline every empty cell touching a filled one
    var o = g.map(function (r) { return r.slice(); });
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
      if (g[y][x]) continue;
      if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(function (v) { var r = g[y + v[1]]; return r && r[x + v[0]]; })) o[y][x] = 'k';
    }
    g = o;

    // face on the screen (lime pixels)
    var L = 'g';
    if (e === 'happy' || e === 'wink') {
      rect(9, 10, 10, 11, L); set(9, 10, 'w');
      if (e === 'wink') { set(13, 11, L); set(14, 10, L); set(15, 11, L); }
      else { rect(13, 10, 14, 11, L); set(13, 10, 'w'); }
      set(10, 13, L); set(13, 13, L); set(11, 14, L); set(12, 14, L);
      set(8, 13, 'p'); set(15, 13, 'p');
    } else if (e === 'joy') {
      set(8, 11, L); set(9, 10, L); set(10, 10, L); set(11, 11, L);
      set(12, 11, L); set(13, 10, L); set(14, 10, L); set(15, 11, L);
      rect(10, 13, 13, 13, L); rect(11, 14, 12, 14, L);
      set(8, 13, 'p'); set(15, 13, 'p');
    } else if (e === 'think') {
      for (var i = 0; i < 3; i++) if ((f + i) % 3 !== 2) rect(8 + i * 3, 12, 9 + i * 3, 12, L);
    } else if (e === 'oops') {
      set(9, 10, L); set(10, 11, L); set(9, 12, L);
      set(14, 10, L); set(13, 11, L); set(14, 12, L);
      set(10, 14, L); set(11, 13, L); set(12, 14, L); set(13, 13, L);
    } else if (e === 'sleepy') {
      rect(9, 12, 10, 12, L); rect(13, 12, 14, 12, L); set(11, 14, L); set(12, 14, L);
      set(19, 2, 'u'); set(20, 2, 'u'); set(20, 3, 'u'); set(19, 4, 'u'); set(20, 4, 'u');
    }
    return g;
  }

  function svg(expression, scale, frame) {
    var g = grid(expression, frame), s = scale || 10, out = '';
    for (var y = 0; y < H; y++) for (var x = 0; x < W;) {
      var c = g[y][x];
      if (!c) { x++; continue; }
      var x0 = x;
      while (x < W && g[y][x] === c) x++;
      out += '<rect x="' + x0 + '" y="' + y + '" width="' + (x - x0) + '" height="1" fill="' + PAL[c] + '"/>';
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" width="' + W * s + '" height="' + H * s +
      '" shape-rendering="crispEdges" role="img" aria-label="Modu Pixel ' + (expression || 'happy') + '"><title>Modu Pixel</title>' + out + '</svg>';
  }

  // Two pixel rows per text line using the upper-half block, truecolor ANSI.
  function ansi(expression, frame) {
    var g = grid(expression, frame), lines = [];
    function rgb(hex) { return [1, 3, 5].map(function (i) { return parseInt(hex.slice(i, i + 2), 16); }).join(';'); }
    for (var y = 0; y < H; y += 2) {
      var line = '';
      for (var x = 0; x < W; x++) {
        var t = g[y][x], b = y + 1 < H ? g[y + 1][x] : null;
        if (!t && !b) { line += '\x1b[0m '; continue; }
        if (t && b) line += '\x1b[38;2;' + rgb(PAL[t]) + ';48;2;' + rgb(PAL[b]) + 'm▀';
        else if (t) line += '\x1b[0m\x1b[38;2;' + rgb(PAL[t]) + 'm▀';
        else line += '\x1b[0m\x1b[38;2;' + rgb(PAL[b]) + 'm▄';
      }
      lines.push(line + '\x1b[0m');
    }
    return lines.join('\n');
  }

  return { grid: grid, svg: svg, ansi: ansi, palette: PAL, expressions: EXPRESSIONS, width: W, height: H };
});
