(function () {
  var W = 0, H = 0, SP = null, hue = 150, target = 150, motes = [];
  function init(S) { W = S.W; H = S.H; SP = AK.glow('rgba(160,255,210,1)', 26); motes = []; for (var i = 0; i < 120; i++) motes.push({ x: Math.random() * W, y: Math.random() * H, r: .5 + Math.random() * 1.6, ph: Math.random() * 6.3 }); }
  function resize(w, h) { W = w; H = h; }
  function frame(c, S) {
    var t = S.t, ptr = S.ptr, p = S.p;
    if (ptr.inside) target = 110 + (ptr.x / W) * 130;
    hue += (target - hue) * .02;
    c.globalCompositeOperation = 'lighter';
    var bands = 7;
    for (var b = 0; b < bands; b++) {
      var x0 = W * (.08 + b * .13) + Math.sin(t * .22 + b) * 40;
      var wdt = W * (.16 + .05 * Math.sin(t * .3 + b));
      var hgt = H * (.55 + .2 * Math.sin(t * .17 + b * 1.3)) * (1 + p * .25);
      var g = c.createLinearGradient(0, 0, 0, hgt);
      g.addColorStop(0, 'hsla(' + (hue + b * 8) + ',80%,62%,0)');
      g.addColorStop(.35, 'hsla(' + (hue + b * 8) + ',82%,60%,' + (.16 + .05 * Math.sin(t * .6 + b)) + ')');
      g.addColorStop(.72, 'hsla(' + (hue + 40 + b * 6) + ',70%,58%,' + (.09 + .04 * Math.cos(t * .5 + b)) + ')');
      g.addColorStop(1, 'hsla(' + (hue + 60) + ',70%,58%,0)');
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(x0, -20);
      for (var y = -20; y < hgt; y += 18) {
        var sway = Math.sin(y * .006 + t * .6 + b) * (26 + b * 5) + Math.sin(y * .013 - t * .3) * 12;
        c.lineTo(x0 + sway, y);
      }
      for (var y2 = hgt; y2 > -20; y2 -= 18) {
        var sway2 = Math.sin(y2 * .006 + t * .6 + b) * (26 + b * 5) + Math.sin(y2 * .013 - t * .3) * 12;
        c.lineTo(x0 + wdt + sway2, y2);
      }
      c.closePath(); c.fill();
    }
    for (var i = 0; i < motes.length; i++) {
      var m = motes[i];
      m.y -= 6 * S.dt / 1000; if (m.y < -10) { m.y = H + 10; m.x = Math.random() * W; }
      c.globalAlpha = .1 + .3 * Math.abs(Math.sin(t * .7 + m.ph));
      c.drawImage(SP, m.x - m.r * 4, m.y - m.r * 4, m.r * 8, m.r * 8);
    }
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  }
  AK.start({ init: init, frame: frame, resize: resize });
  AK.sound('assets/amb.mp3');
})();
