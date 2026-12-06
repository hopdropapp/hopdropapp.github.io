// Shared by every page. No analytics. The only request off this site asks
// GitHub's public API for the newest releases.
(function () {
  // Fill these in as each store build ships. null shows "Coming soon".
  // macOS and Windows come from GitHub Releases instead, see RELEASES below.
  var DOWNLOADS = {
    ios: null,      // https://apps.apple.com/app/id…
    android: null,  // https://play.google.com/store/apps/details?id=…
    linux: null     // e.g. a GitHub Releases AppImage or .deb
  };

  // Each platform has its own version and tags (windows-v1.2.3, macos-v1.2.3),
  // so GitHub's single "latest release" can be either one. The page asks
  // GitHub for the newest finished release of each platform instead.
  var REPO = 'hopdropapp/hopdrop';
  var ALL_RELEASES = 'https://github.com/' + REPO + '/releases';
  var RELEASES = {
    windows: { tag: 'windows-v', main: /-x64-setup\.exe$/i, alt: /-arm64-setup\.exe$/i },
    // The disk image when a release has one, else the zip the app updates from.
    mac: { tag: 'macos-v', main: [/\.dmg$/i, /-macos\.zip$/i] }
  };

  var STRINGS = {
    en: {
      tagline: 'Send files to anyone, nearby or across the internet. No account, no server.',
      how1: 'Nearby devices show up on their own.',
      how2: 'Anyone else: share a three-word code, a link or a QR code.',
      how3: 'Files go straight from device to device, end-to-end encrypted.',
      get: 'Get Hopdrop',
      soon: 'Coming soon',
      download: 'Download',
      thisDevice: 'This device',
      version: 'Version {v}',
      fromGitHub: 'Download from GitHub',
      windowsButton: 'Download for Windows',
      windowsNeeds: 'Windows 10 (version 2004) or later. The installer lets Hopdrop through Windows Firewall, so nearby devices can find this PC.',
      windowsArm: 'ARM PC (Snapdragon)? Get the ARM64 version.',
      windowsX64: 'Not an ARM PC? Get the x64 version.',
      macButton: 'Download for Mac',
      macNeeds: 'macOS 26 or later. Open the download and move Hopdrop to Applications, where it keeps itself up to date.',
      footer: 'This site is static and has no analytics. Invite links keep everything after # on your device.',
      inviteTitle: 'Someone wants to send you files',
      inviteLead: 'This link connects you straight to their Hopdrop. It works once and expires after a few minutes.',
      open: 'Open in Hopdrop',
      copy: 'Copy link',
      copied: 'Copied',
      noApp: 'Don’t have Hopdrop yet? Install it, then come back and tap Open in Hopdrop.',
      pasteHint: 'You can also copy this link and paste it into Hopdrop: click your own bubble, then Enter code.',
      empty: 'This link is incomplete. Ask the sender for a new one.',
      inApp: 'This app’s browser can’t open Hopdrop. Tap ··· and choose Open in Browser, or copy the link.'
    },
    'zh-Hans': {
      tagline: '把文件发给任何人，近在身边或远隔网络。无需账号，没有服务器。',
      how1: '附近的设备会自动出现。',
      how2: '其他人：分享三个单词的取件码、链接或二维码。',
      how3: '文件在设备之间直接传输，端到端加密。',
      get: '获取 Hopdrop',
      soon: '即将推出',
      download: '下载',
      thisDevice: '当前设备',
      version: '版本 {v}',
      fromGitHub: '从 GitHub 下载',
      windowsButton: '下载 Windows 版',
      windowsNeeds: 'Windows 10（版本 2004）或更高版本。安装程序会让 Hopdrop 通过 Windows 防火墙，附近的设备才能找到这台电脑。',
      windowsArm: 'ARM 电脑（骁龙）？下载 ARM64 版。',
      windowsX64: '不是 ARM 电脑？下载 x64 版。',
      macButton: '下载 Mac 版',
      macNeeds: 'macOS 26 或更高版本。打开下载的文件，把 Hopdrop 拖到「应用程序」文件夹，它会在那里自动更新。',
      footer: '本站是静态页面，没有任何统计。邀请链接中 # 之后的内容只留在你的设备上。',
      inviteTitle: '有人想给你发文件',
      inviteLead: '这个链接会把你直接连到对方的 Hopdrop。只能用一次，几分钟后失效。',
      open: '在 Hopdrop 中打开',
      copy: '复制链接',
      copied: '已复制',
      noApp: '还没有 Hopdrop？先安装，然后回到这里点「在 Hopdrop 中打开」。',
      pasteHint: '也可以复制这个链接，粘贴到 Hopdrop：点自己的气泡，再选「输入取件码」。',
      empty: '这个链接不完整，请让对方重新发一个。',
      inApp: '当前 App 的内置浏览器无法打开 Hopdrop。点右上角 ··· 选择「在浏览器打开」，或复制链接。'
    }
  };

  var lang = /^zh/i.test(navigator.language || '') ? 'zh-Hans' : 'en';
  var t = function (k) { return (STRINGS[lang] && STRINGS[lang][k]) || STRINGS.en[k] || k; };
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });

  var ua = navigator.userAgent || '';
  var isIPad = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
  var platform = /iPhone|iPad|iPod/.test(ua) || isIPad ? 'ios'
    : /Android/.test(ua) ? 'android'
    : /Windows/.test(ua) ? 'windows'
    : /Linux|X11|CrOS/.test(ua) ? 'linux'
    : /Macintosh|Mac OS X/.test(ua) ? 'mac' : 'other';
  var inAppBrowser = /MicroMessenger|QQ\/|Weibo|DingTalk|FBAN|FBAV|Instagram|Line\//i.test(ua);

  // Platform list: <div class="platforms" data-platforms></div>
  // Platforms with a release get a download block, the visitor's own first;
  // the rest are small "Coming soon" tiles.
  var NAMES = { mac: 'macOS', ios: 'iPhone & iPad', android: 'Android', windows: 'Windows', linux: 'Linux' };
  var ORDER = ['mac', 'windows', 'ios', 'android', 'linux'];
  var boxes = Array.prototype.slice.call(document.querySelectorAll('[data-platforms]'));
  var isArm = false;

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }
  function link(tag, cls, href, text) {
    var a = el(href ? 'a' : tag, cls, text);
    if (href) { a.href = href; a.rel = 'noopener'; }
    return a;
  }

  // releases: { windows: {version, main, alt} | null, … }, or null while
  // unknown (loading, or GitHub didn't answer): then link to all releases.
  function render(releases) {
    var blocks = ORDER.filter(function (k) { return RELEASES[k] && (!releases || releases[k]); });
    blocks.sort(function (a, b) { return (b === platform) - (a === platform); });
    var tiles = ORDER.filter(function (k) { return blocks.indexOf(k) < 0; });

    boxes.forEach(function (box) {
      box.textContent = '';
      blocks.forEach(function (k) {
        var r = releases && releases[k];
        var d = el('div', 'dl' + (k === platform ? ' current' : ''));
        var head = el('div', 'dl-head');
        head.appendChild(el('b', '', NAMES[k]));
        if (k === platform) head.appendChild(el('span', 'small', t('thisDevice')));
        d.appendChild(head);

        // On an ARM PC the ARM64 installer leads; x64 runs there too, emulated.
        var main = r && r.main, alt = r && r.alt, altText = 'windowsArm';
        if (k === 'windows' && isArm && alt) { main = r.alt; alt = r.main; altText = 'windowsX64'; }
        var row = el('div', 'dl-row');
        row.appendChild(link('a', 'btn primary', main || (r && r.page) || ALL_RELEASES,
          r ? t(k + 'Button') : t('fromGitHub')));
        if (r) row.appendChild(el('span', 'small', t('version').replace('{v}', r.version)));
        d.appendChild(row);

        var needs = el('p', 'small', t(k + 'Needs'));
        if (alt) { needs.appendChild(document.createTextNode(' ')); needs.appendChild(link('a', '', alt, t(altText))); }
        d.appendChild(needs);
        box.appendChild(d);
      });

      var grid = el('div', 'tiles');
      tiles.forEach(function (k) {
        var href = DOWNLOADS[k];
        var tile = link('div', 'platform' + (k === platform ? ' current' : ''), href);
        tile.appendChild(el('b', '', NAMES[k]));
        tile.appendChild(el('span', 'small', (href ? t('download') : t('soon')) + (k === platform ? ' · ' + t('thisDevice') : '')));
        grid.appendChild(tile);
      });
      box.appendChild(grid);
    });
  }

  // "1.2.3" → [1, 2, 3], for picking the highest version.
  function newer(a, b) {
    var x = a.split('.').map(Number), y = b.split('.').map(Number);
    for (var i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0);
    return false;
  }
  function pick(list) {
    var out = {};
    Object.keys(RELEASES).forEach(function (k) {
      var spec = RELEASES[k], best = null;
      list.forEach(function (rel) {
        if (rel.draft || rel.prerelease || rel.tag_name.indexOf(spec.tag) !== 0) return;
        var version = rel.tag_name.slice(spec.tag.length);
        if (!/^\d+\.\d+\.\d+$/.test(version) || (best && !newer(version, best.version))) return;
        // The first pattern a file of the release matches.
        var asset = function (res) {
          var a = null;
          [].concat(res || []).some(function (re) {
            a = (rel.assets || []).filter(function (f) { return re.test(f.name); })[0];
            return a;
          });
          return a ? a.browser_download_url : null;
        };
        best = { version: version, page: rel.html_url, main: asset(spec.main), alt: asset(spec.alt) };
      });
      out[k] = best;
    });
    return out;
  }

  if (boxes.length) {
    // GitHub usually answers at once; if it's slow, show links to all releases meanwhile.
    var answered = false;
    setTimeout(function () { if (!answered) render(null); }, 1500);
    var KEY = 'hopdrop-releases', MAX_AGE = 10 * 60 * 1000;
    var cached = null;
    try { cached = JSON.parse(sessionStorage.getItem(KEY)); } catch (e) {}
    var arch = navigator.userAgentData && navigator.userAgentData.getHighEntropyValues
      ? navigator.userAgentData.getHighEntropyValues(['architecture']).then(function (v) { isArm = v.architecture === 'arm'; }, function () {})
      : Promise.resolve();
    var releases = cached && Date.now() - cached.at < MAX_AGE ? Promise.resolve(cached.releases)
      : fetch('https://api.github.com/repos/' + REPO + '/releases?per_page=100', {
          headers: { Accept: 'application/vnd.github+json' }, referrerPolicy: 'no-referrer', credentials: 'omit'
        }).then(function (res) {
          if (!res.ok) throw new Error(res.status);
          return res.json();
        }).then(function (list) {
          var r = pick(list);
          try { sessionStorage.setItem(KEY, JSON.stringify({ at: Date.now(), releases: r })); } catch (e) {}
          return r;
        });
    Promise.all([releases, arch]).then(function (v) { answered = true; render(v[0]); },
      function () { answered = true; arch.then(function () { render(null); }); });
  }

  window.Hopdrop = { t: t, platform: platform, inAppBrowser: inAppBrowser };
})();
