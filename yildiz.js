// İmlecin olduğu yerde derine inen bir boşluk açılır; çevredeki yıldızlar içine çekilip dipte kaybolur.
{
  const c = document.createElement("canvas"), x = c.getContext("2d");
  if (x && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    c.id = "gok"; c.setAttribute("aria-hidden", "true"); document.body.prepend(c); document.body.classList.add("canli");
    const AGIZ = 42, ETKI = 125; // boşluğun yarıçapı, çekimin ulaştığı uzaklık
    const renk = ["#fff", "#fff", "#cfe0ff", "#ffe3cf"], rast = (a, b) => a + Math.random() * (b - a);
    let G = 0, Y = 0, O = 1, S = [], hx = 0, hy = 0, bx = 0, by = 0, dx = 0, dy = 0, A = 0, L = 1, hl = 1, guc = 0, son = 0, once = 0, acik = false, istek = 0;

    // s.ic: boşluğa düştüyse eksene uzaklığı (ağızda M, dipte 0); düşmediyse 0
    const dogur = (s, yakin) => {
      s.ic = 0; s.o = 0; s.x = rast(0, G); s.y = rast(0, Y);
      if (yakin) { const a = rast(0, 6.283), u = rast(AGIZ * 1.15, ETKI) * O; s.x = bx + Math.cos(a) * u; s.y = by + Math.sin(a) * u; }
    };
    const cukur = M => {
      const g = x.createRadialGradient(bx + dx, by + dy, 0, bx, by, M * 1.25); // duvar yukarıda soluk mavi, dibe doğru siyah
      g.addColorStop(0, "#000"); g.addColorStop(.3, "#000"); g.addColorStop(.55, "rgba(7,12,26,1)");
      g.addColorStop(.76, "rgba(17,29,58,.7)"); g.addColorStop(.88, "rgba(22,40,80,.24)"); g.addColorStop(1, "rgba(22,40,80,0)");
      x.globalAlpha = A * (.55 + .45 * L); x.fillStyle = g; x.beginPath(); x.arc(bx, by, M * 1.25, 0, 7); x.fill();
      const r = M * .3 + .1, i = x.createRadialGradient(bx + dx, by + dy, 0, bx + dx, by + dy, r); // çok derinde sönük ışık
      i.addColorStop(0, "rgba(255,190,175,.6)"); i.addColorStop(.12, "rgba(255,95,80,.34)"); i.addColorStop(1, "rgba(255,60,60,0)");
      x.globalAlpha = A * L; x.fillStyle = i; x.beginPath(); x.arc(bx + dx, by + dy, r, 0, 7); x.fill();
    };
    const ciz = simdi => {
      istek = 0; const f = Math.min(3, Math.max(.2, (simdi - once) / 16.7 || 1)); once = simdi;
      const y = k => 1 - (1 - k) ** f, hedef = acik ? 1 : 0; // ekran hızından bağımsız yumuşatma
      bx += (hx - bx) * y(.16); by += (hy - by) * y(.16); A += (hedef - A) * y(.08); L += (hl - L) * y(.12);
      let ex = -(hx - bx) * .5, ey = 5 * O - (hy - by) * .5; // dip, hareket ederken geride kalır
      const u = Math.hypot(ex, ey), sinir = 16 * O; if (u > sinir) { ex *= sinir / u; ey *= sinir / u; }
      dx += (ex - dx) * y(.1); dy += (ey - dy) * y(.1);
      guc += ((acik && simdi - son < 10000 ? 1 : 0) - guc) * y(.05); // 10 sn hareket yoksa durulur
      if (!acik && A < .01) A = 0;
      const M = AGIZ * O * A, E = ETKI * O; let soluk = false;
      x.clearRect(0, 0, G, Y); if (A) cukur(M);
      x.lineCap = "round";
      for (const s of S) {
        if (s.o < s.p) { s.o = Math.min(s.p, s.o + .012 * f); soluk = true; }
        x.strokeStyle = x.fillStyle = s.c;
        if (!s.ic) {
          const a = bx - s.x, b = by - s.y, q = Math.hypot(a, b) || 1; let v = 0;
          if (A && q < E) {
            v = guc * A * (.25 + 5.5 * ((1 - q / E) / (1 - AGIZ / ETKI)) ** 2.2) * s.h; const w = v * .55; // çekim + dönüş
            s.x += (a / q * v - b / q * w) * f; s.y += (b / q * v + a / q * w) * f;
            if (q < M) { s.ic = q; s.aci = Math.atan2(-b, -a); }
          }
          x.globalAlpha = s.o * (v > .5 ? .5 + .5 * L : 1);
          if (v > .9) { const n = v * 2.6; x.lineWidth = s.r * 2; x.beginPath(); x.moveTo(s.x, s.y); x.lineTo(s.x - (a / q - b / q * .55) * n, s.y - (b / q + a / q * .55) * n); x.stroke(); }
          else { x.beginPath(); x.arc(s.x, s.y, s.r, 0, 7); x.fill(); }
        } else { // içeride: derine indikçe eksene yaklaşır, küçülür, söner
          const k = Math.max(guc, acik ? 0 : .8);
          s.ic *= (1 - .026 * s.h * k) ** f; s.aci += (.012 + .03 * (1 - Math.min(1, s.ic / (AGIZ * O)))) * f * k;
          const t = Math.min(1, s.ic / (AGIZ * O)); // 1 ağızda, 0 dipte
          if (t < .05 || !A) { dogur(s, acik && Math.random() < .75); soluk = true; continue; }
          const yer = (r, o) => { const e = 1 - Math.min(1, r / (AGIZ * O)); return [bx + dx * e + Math.cos(o) * r, by + dy * e + Math.sin(o) * r]; };
          const p = yer(s.ic, s.aci), z = yer(s.ic * 1.17, s.aci - .07);
          x.globalAlpha = s.o * Math.min(1, .2 + t) * Math.min(1, A * 1.5) * (.4 + .6 * L); x.lineWidth = Math.max(.5, s.r * 2.1 * t ** .6);
          x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(z[0], z[1]); x.stroke();
        }
      }
      if (soluk || Math.abs(hx - bx) + Math.abs(hy - by) > .1 || Math.abs(hedef - A) > .002 || Math.abs(hl - L) > .005 || (A && guc > .01)) iste();
    };
    const iste = () => { if (!istek) { if (performance.now() - once > 100) once = performance.now() - 16; istek = requestAnimationFrame(ciz); } };
    const kur = () => {
      const ayni = innerWidth === G && innerHeight <= Y; if (ayni) return; // telefonda adres çubuğu oynayınca yeniden kurma
      G = innerWidth; Y = innerHeight; O = G < 700 ? .62 : 1; const p = Math.min(devicePixelRatio || 1, 2);
      c.width = G * p; c.height = Y * p; c.style.width = G + "px"; c.style.height = Y + "px"; x.setTransform(p, 0, 0, p, 0, 0);
      S = Array.from({ length: Math.min(900, Math.round(G * Y / 1700)) }, () => {
        const s = { r: .6 + Math.random() ** 2 * 1.1, p: rast(.4, 1), h: rast(.7, 1.35), c: renk[Math.random() * 4 | 0], aci: 0 };
        dogur(s); s.o = s.p; return s;
      });
      iste();
    };
    const kapat = () => { acik = false; iste(); };
    addEventListener("pointermove", e => {
      hx = e.clientX; hy = e.clientY; son = performance.now(); if (A < .02) { bx = hx; by = hy; }
      hl = e.target.closest?.("h1,h2,p,a,time,figure,article,button,.gunler") ? .35 : 1; // yazı üstünde kısılır
      acik = true; iste();
    }, { passive: true });
    document.documentElement.addEventListener("pointerleave", kapat);
    addEventListener("pointerup", e => { if (e.pointerType !== "mouse") kapat(); });
    addEventListener("pointercancel", kapat);
    addEventListener("resize", kur); kur();
  }
}
