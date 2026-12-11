// Nav toggle (both pages)
const btn = document.getElementById('nav-btn');
const drawer = document.getElementById('nav-drawer');
if (btn && drawer) {
  btn.addEventListener('click', () => {
    const o = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!o));
    btn.setAttribute('aria-label', o ? 'Open menu' : 'Close menu');
    drawer.classList.toggle('open', !o);
    drawer.setAttribute('aria-hidden', String(o));
    document.body.style.overflow = o ? '' : 'hidden';
  });
  drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    btn.setAttribute('aria-expanded', 'false');
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
      btn.click();
      btn.focus();
    }
  });
}

// FAQ accordion (index only)
const faqAcc = document.getElementById('faq-acc');
if (faqAcc) {
  faqAcc.addEventListener('click', e => {
    const q = e.target.closest('.faq-q');
    if (!q) return;
    const item = q.closest('.faq-item');
    const ans = document.getElementById(q.getAttribute('aria-controls'));
    const open = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => {
      i.classList.remove('open');
      i.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      const a = document.getElementById(i.querySelector('.faq-q').getAttribute('aria-controls'));
      if (a) a.hidden = true;
    });
    if (!open) {
      item.classList.add('open');
      q.setAttribute('aria-expanded', 'true');
      if (ans) {
        ans.hidden = false;
        ans.setAttribute('aria-live', 'polite');
      }
    }
  });
}

// Practice-areas tabs (index only)
const pracList = document.getElementById('prac-list');
if (pracList) {
  const pdata = [
    { tag: 'Divorce Law', title: 'Divorce & Legal Separation', text: 'Florida is a no-fault divorce state — but equitable distribution, parental responsibility, and support determinations are deeply complex. We manage every stage from petition through financial discovery, parenting negotiations, and final hearing — whether amicable or aggressively contested.' },
    { tag: 'Family Law', title: 'Child Custody & Parenting Plans', text: "Florida law governs custody through 'time-sharing' and 'parental responsibility.' We build detailed, enforceable parenting plans that protect your relationship with your children and defend your parental rights — through mediated agreement or courtroom advocacy." },
    { tag: 'Family Law', title: 'Child & Spousal Support', text: "We ensure all income sources are properly accounted for, challenge attempts to understate income, and pursue modifications when circumstances change substantially. Florida's 2023 alimony reforms require precise legal strategy for both support seekers and those contesting obligations." },
    { tag: 'Complex Divorce', title: 'High-Net-Worth Divorce', text: 'When businesses, investment portfolios, luxury real estate, and retirement accounts are at stake, divorce requires specialized financial expertise. We collaborate with forensic accountants and business valuators to ensure complete asset discovery and fight for your fair share.' },
    { tag: 'Safety & Protection', title: 'Domestic Violence Injunctions', text: 'We provide swift, decisive action when safety is at risk. Emergency injunctions for protection, full representation at hearings, and assistance in all related divorce, custody, and asset matters — a comprehensive legal shield and a clear path to stability.' },
    { tag: 'Family Formation', title: 'Adoptions & Guardianship', text: 'We guide families through stepparent adoptions, agency adoptions, and guardianship proceedings with expertise and genuine care — from home study coordination and consent requirements through final hearing.' },
    { tag: 'Paternity Law', title: "Paternity & Father's Rights", text: 'We represent both mothers seeking to establish paternity and fathers asserting parental rights. Florida law provides strong protections for involved fathers — and we know how to use them effectively in court.' },
    { tag: 'Post-Divorce', title: 'Post-Divorce Modifications', text: "Life changes after divorce. We help you modify custody, time-sharing, and support orders when circumstances have substantially changed — protecting your rights and your family's evolving needs as your life moves forward." },
    { tag: 'Spousal Support', title: 'Alimony & Spousal Support', text: "Florida's 2023 alimony reforms eliminated permanent alimony, replacing it with bridge-the-gap, rehabilitative, and durational awards based on the length of the marriage and each party's financial circumstances. Whether you are seeking support or defending against an unfair claim, our attorneys build precise financial arguments supported by documentation, expert analysis, and current Florida case law. We also handle post-judgment modification and enforcement when circumstances change." }
  ];
  pracList.addEventListener('click', e => {
    const b = e.target.closest('.prac-btn');
    if (!b) return;
    document.querySelectorAll('.prac-btn').forEach(x => x.setAttribute('aria-selected', 'false'));
    b.setAttribute('aria-selected', 'true');
    const d = pdata[parseInt(b.dataset.i)];
    document.getElementById('pp-tag').textContent = d.tag;
    document.getElementById('pp-title').textContent = d.title;
    document.getElementById('pp-text').textContent = d.text;
    if (window.innerWidth < 860) document.getElementById('prac-panel').scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' });
  });
  pracList.addEventListener('keydown', e => {
    const bs = [...document.querySelectorAll('.prac-btn')];
    const i = bs.indexOf(document.activeElement);
    if (i === -1) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); bs[Math.min(i + 1, bs.length - 1)].focus(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); bs[Math.max(i - 1, 0)].focus(); }
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); bs[i].click(); }
  });
}

// Scroll reveal (both pages)
const obs = new IntersectionObserver(es => {
  es.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('vis');
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

// Live ticker countdown (all pages)
const ticker = document.getElementById('live-ticker');
if (ticker) {
  const tA = document.getElementById('ticker-a');
  const tB = document.getElementById('ticker-b');
  const nyParts = () => {
    const p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', second: 'numeric', hour12: false }).formatToParts(new Date());
    const g = t => p.find(x => x.type === t).value;
    return { day: g('weekday'), h: +g('hour') % 24, m: +g('minute'), s: +g('second') };
  };
  const update = () => {
    const n = nyParts();
    const days = ['Thu','Fri','Sat','Sun','Mon','Tue','Wed'];
    const isLive = n.day === 'Thu' && n.h === 12;
    let text;
    if (isLive) {
      ticker.classList.add('is-live');
      text = 'LUNA LAW IS LIVE NOW — WATCH THE STREAM • ';
    } else {
      ticker.classList.remove('is-live');
      let dIdx = days.indexOf(n.day);
      let secsToday = n.h * 3600 + n.m * 60 + n.s;
      let target = 12 * 3600;
      let dayOffset = dIdx === 0 ? (secsToday < target ? 0 : 7) : (7 - dIdx) % 7;
      if (dIdx === 0 && n.h === 12) dayOffset = 0; // covered by isLive
      let secs = dayOffset * 86400 + target - secsToday;
      if (secs < 0) secs += 7 * 86400;
      const d = Math.floor(secs / 86400), h = Math.floor(secs % 86400 / 3600), m = Math.floor(secs % 3600 / 60);
      const cd = (d > 0 ? d + 'D ' : '') + String(h).padStart(2,'0') + 'H ' + String(m).padStart(2,'0') + 'M';
      text = 'LUNA LAW GOES LIVE EVERY THURSDAY AT 12 PM ET — NEXT STREAM IN ' + cd + ' • ';
    }
    if (tA.textContent !== text) { tA.textContent = text; tB.textContent = text; }
    else { tA.textContent = text; tB.textContent = text; }
  };
  update();
  setInterval(update, 1000);
}

// Instagram feed (Elfsight) — script injected on scroll to protect page speed
const instaFeed = document.getElementById('insta-feed');
if (instaFeed) {
  const loadElfsight = () => {
    if (document.getElementById('elfsight-platform')) return;
    const s = document.createElement('script');
    s.id = 'elfsight-platform';
    s.src = 'https://elfsightcdn.com/platform.js';
    s.async = true;
    document.body.appendChild(s);
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => {
      if (es.some(e => e.isIntersecting)) { loadElfsight(); io.disconnect(); }
    }, { rootMargin: '600px 0px' });
    io.observe(instaFeed);
  } else {
    loadElfsight();
  }
}

// Click-to-play YouTube facade — iframe injected only on click to protect page speed
document.querySelectorAll('.yt-lite').forEach(box => {
  const play = () => {
    if (box.querySelector('iframe')) return;
    const id = box.dataset.videoId;
    const f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&modestbranding=1';
    f.title = box.dataset.videoTitle || 'Luna Law video';
    f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    f.allowFullscreen = true;
    box.appendChild(f);
    if (typeof gtag === 'function') gtag('event', 'youtube_click', {'event_category': 'engagement', 'event_label': 'Intro Video Play'});
  };
  box.addEventListener('click', play);
  box.querySelector('.yt-lite-play').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(); } });
});

// Click-to-load Instagram reel facade (Ask Luna pages) — iframe injected only on click to protect page speed
document.querySelectorAll('.ig-lite').forEach(box => {
  const load = () => {
    if (box.querySelector('iframe')) return;
    const f = document.createElement('iframe');
    f.src = 'https://www.instagram.com/reel/' + box.dataset.reelId + '/embed/';
    f.title = box.dataset.reelTitle || 'Instagram reel from Luna Law';
    f.allow = 'encrypted-media; picture-in-picture; web-share';
    f.allowFullscreen = true;
    box.classList.add('is-loaded');
    box.appendChild(f);
    if (typeof gtag === 'function') gtag('event', 'instagram_click', {'event_category': 'engagement', 'event_label': 'Reel Play: ' + (box.dataset.reelTitle || box.dataset.reelId)});
  };
  box.addEventListener('click', load);
});

// Google Ads: click-ID capture + guarded conversions (never fire on button clicks)
(() => {
  const DAY = 86400000;
  const store = {
    get(k){ try { return JSON.parse(localStorage.getItem(k)); } catch(e){ return undefined; } },
    set(k,v){ try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch(e){ return false; } },
    del(k){ try { localStorage.removeItem(k); } catch(e){} }
  };
  let storageOk = true;
  try { localStorage.setItem('ll_t','1'); localStorage.removeItem('ll_t'); } catch(e){ storageOk = false; }

  // 1. Capture ad click IDs from the landing URL, keep 90 days
  const qs = new URLSearchParams(location.search);
  const ids = {};
  ['gclid','gbraid','wbraid'].forEach(k => { const v = qs.get(k); if (v) ids[k] = v.slice(0,200); });
  if (Object.keys(ids).length) store.set('ll_click_ids', Object.assign(ids, {ts: Date.now()}));
  let saved = store.get('ll_click_ids');
  if (saved && Date.now() - saved.ts > 90 * DAY) { store.del('ll_click_ids'); saved = null; }

  // 2. Contact form: fill hidden fields, flag a real submission
  const form = document.querySelector('form[name="contact"]');
  if (form) {
    const fill = () => ['gclid','gbraid','wbraid'].forEach(k => { const i = form.querySelector('input[name="'+k+'"]'); if (i && saved && saved[k]) i.value = saved[k]; });
    fill();
    form.addEventListener('submit', () => {
      fill(); store.set('ll_form_sent', Date.now());
      // GA submit event lives here, not in an inline onsubmit: Netlify's form processing rewrites the <form> tag and breaks inline handlers on it
      if (typeof gtag === 'function') gtag('event', 'contact_form_submit', {'event_category': 'engagement', 'event_label': 'Contact Form'});
    });
  }

  // 3. Calendly links: flag that a booking was started from this site
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href*="calendly.com/hernanlunalaw"]');
    if (a) store.set('ll_booking_started', Date.now());
  });

  // 4. Fire the conversion once, only on the confirmation pages, only after the matching flag
  const kind = document.body.dataset.conversion;
  if (kind && typeof gtag === 'function') {
    const cfg = {
      contact: {flag: 'll_form_sent', maxAge: DAY, send_to: 'AW-18090866519/IHypCPvFmcgdENfusrJD'},
      booking: {flag: 'll_booking_started', maxAge: 7 * DAY, send_to: 'AW-18090866519/VvPuCP7FmcgdENfusrJD', ga: 'booking_confirmed'}
    }[kind];
    if (cfg) {
      const t = store.get(cfg.flag);
      const ok = !storageOk || (typeof t === 'number' && Date.now() - t < cfg.maxAge); // if storage is blocked we cannot guard, so count rather than lose the lead
      if (ok) {
        gtag('event', 'conversion', {'send_to': cfg.send_to});
        if (cfg.ga) gtag('event', cfg.ga, {'event_category': 'engagement', 'event_label': 'Calendly Booking Confirmed'});
        store.del(cfg.flag); // a reload or a direct visit does not count again
      }
    }
    if (kind === 'booking' && location.search) history.replaceState(null, '', location.pathname);
  }
})();
