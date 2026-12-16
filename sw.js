/* 绝命毒师 · Dr. Meth — offline cache service worker (generated) */
const CACHE = 'jmds-pwa-v2';
const ASSETS = [
  './7.ttf',
  './README.md',
  './a1a.png',
  './a1b.png',
  './a1c.png',
  './a1d.png',
  './a1e.png',
  './a1f.png',
  './a2a.png',
  './a2b.png',
  './a2c.png',
  './a2d.png',
  './a2e.png',
  './a2f.png',
  './a3a.png',
  './a3b.png',
  './a3c.png',
  './a3d.png',
  './a3e.png',
  './a3f.png',
  './a4a.png',
  './a4b.png',
  './a4c.png',
  './a4d.png',
  './a4e.png',
  './a4f.png',
  './apple-touch-icon.png',
  './astroman.png',
  './banker.png',
  './base64.js',
  './bigback.png',
  './black.png',
  './blackpic.png',
  './brave.png',
  './buybanker.png',
  './buyblack.png',
  './buychef.png',
  './buychina.png',
  './buycop.png',
  './buydealer.png',
  './buyfacility.png',
  './buyhalloween.png',
  './buyhideout.png',
  './buyhouse.png',
  './buyimage1.png',
  './buyimage2.png',
  './buyimage3.png',
  './buyimage4.png',
  './buyisland.png',
  './buylair.png',
  './buymaxb.png',
  './buymaxbg.png',
  './buymethstar.png',
  './buymoon.png',
  './buyplanet.png',
  './buysun.png',
  './buysuper.png',
  './buytrailer.png',
  './cash.png',
  './cave.png',
  './cavepic.png',
  './chemist.png',
  './china.png',
  './chinapic.png',
  './chinese.png',
  './clickinfo.png',
  './clicklock.png',
  './cop.png',
  './copyright.png',
  './core.png',
  './crackhead.png',
  './dark.png',
  './dealer.png',
  './dealergoatee.png',
  './diplomat.png',
  './donate.png',
  './doublecloock.png',
  './expansioni.png',
  './expansionii.png',
  './expansioniii.png',
  './exportb.png',
  './facebook.png',
  './facility.png',
  './facilitypic.png',
  './failed.png',
  './farmer.png',
  './fb.png',
  './feed.png',
  './feedg.png',
  './foam.png',
  './foreground0.png',
  './foreground1.png',
  './foreground10.png',
  './foreground11.png',
  './foreground12.png',
  './foreground13.png',
  './foreground2.png',
  './foreground3.png',
  './foreground4.png',
  './foreground5.png',
  './foreground6.png',
  './foreground7.png',
  './foreground8.png',
  './foreground9.png',
  './goatee.png',
  './gramfall.png',
  './halloween.png',
  './halloweenpic.png',
  './hole.png',
  './house.png',
  './houselock.png',
  './icons/apple-touch-icon-120.png',
  './icons/apple-touch-icon-152.png',
  './icons/favicon-64.png',
  './icons/icon-1024.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './importb.png',
  './index.html',
  './indian.png',
  './infobox.png',
  './intro.png',
  './island.png',
  './islandpic.png',
  './joe.png',
  './joe2.png',
  './joe3.png',
  './killjoe.png',
  './lab.png',
  './lair.png',
  './lairpic.png',
  './locka.png',
  './manifest.webmanifest',
  './masterchef.png',
  './masterdealer.png',
  './meth0.png',
  './meth1.png',
  './meth2.png',
  './meth3.png',
  './meth4.png',
  './methamatics.png',
  './methbubbles.png',
  './methstar.png',
  './methstarpic.png',
  './methtrooper.png',
  './moneyfall.png',
  './moon.png',
  './moonpic.png',
  './mrmine.png',
  './nerd.png',
  './options.png',
  './page1.png',
  './page2.png',
  './pagelock.png',
  './pause.png',
  './planet.png',
  './planetpic.png',
  './play.png',
  './politician.png',
  './puppeteer.png',
  './purifyi.png',
  './purifyii.png',
  './purifyiii.png',
  './purity.png',
  './pwa.js',
  './quote0.png',
  './quote1.png',
  './quote10.png',
  './quote2.png',
  './quote3.png',
  './quote4.png',
  './quote5.png',
  './quote6.png',
  './quote7.png',
  './quote8.png',
  './quote9.png',
  './rank.png',
  './redneck.png',
  './refer.png',
  './robots.txt',
  './sac.png',
  './sacrifice.png',
  './saveb.png',
  './saveicon.png',
  './science.png',
  './secret.png',
  './sell.png',
  './slave.png',
  './slavetrader.png',
  './smallback.png',
  './statsb.png',
  './street.png',
  './streetpic0.png',
  './streetpic1.png',
  './streetpic2.png',
  './streetpic3.png',
  './streetpic4.png',
  './styles.css',
  './success.png',
  './sun.png',
  './sunpic.png',
  './superchem.png',
  './superdealer.png',
  './taba.png',
  './tabb.png',
  './tabp.png',
  './tabu.png',
  './trailer.png',
  './trailerpic.png',
  './trophy1.png',
  './trophy2.png',
  './trophy3.png',
  './trophy4.png',
  './trophy5.png',
  './trophy6.png',
  './trophy7.png',
  './trophy8.png',
  './trophy9.png',
  './upgradecheck.png',
  './upgradegrey.png',
  './upgradelock.png',
  './weibo.png',
  './zombie.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return; // cross-origin: let the network handle it

  if (req.mode === 'navigate') {
    // network-first for pages, fall back to the cached app shell when offline
    event.respondWith(
      fetch(req).then((resp) => {
        if (resp && resp.ok) {
          const copy = resp.clone();
          caches.open(CACHE).then((c) => c.put('./index.html', copy)).catch(() => {});
        }
        return resp;
      }).catch(() => caches.match('./index.html'))
    );
    return;
  }

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((resp) => {
        if (resp && resp.ok) {
          const copy = resp.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        }
        return resp;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
