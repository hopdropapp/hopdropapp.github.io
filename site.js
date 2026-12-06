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
      navLabel: 'Site',
      navFeatures: 'Features',
      navDownload: 'Download',
      navSource: 'Source code',
      navSponsor: 'Sponsor',
      lead: 'Hopdrop is a free, open-source app for macOS and Windows. Devices on your network show up on their own; anyone farther away gets a three-word code, a link or a QR code.',
      ctaDownload: 'Download',
      ctaSource: 'View on GitHub',
      featuresTitle: 'What Hopdrop does',
      nearbyTitle: 'Nearby, with no setup',
      nearbyBody: 'Devices on the same network appear around your own bubble on their own, found with mDNS. Click one to send it files, folders or a note.',
      farTitle: 'Far away, with a code, QR or link',
      farBody: 'For anyone else, Hopdrop makes a three-word pickup code such as “maple river orbit”, an invite link and a QR code of that link; each works once and expires after ten minutes. They connect straight to you, through NAT. With no direct path, data can go through n0’s free public relays; turn Relay fallback off to stay direct, or add relays of your own.',
      textTitle: 'Files and text',
      textBody: 'Send files and folders, an image from the clipboard, or text you paste or type. Text arrives as text they can copy, not as a file.',
      pocketTitle: 'The pocket and the shelf',
      pocketBody: 'Put files in your pocket, then click one bubble or several to send the batch to each. The pocket stays filled until you start a new batch; earlier batches wait on the shelf beside it, to click or drag onto a bubble again.',
      localsendTitle: 'Works with LocalSend',
      localsendBody: 'LocalSend apps on the same network show up as devices too, so you can trade files with phones and computers that run LocalSend. It’s on by default and can be turned off in Settings.',
      visibleTitle: 'You choose who sees you',
      visibleBody: 'Be visible to everyone nearby, to paired devices only, or to no one. Pairing compares a safety number on both screens; paired devices can always reach you, and everyone else asks first.',
      logTitle: 'Flight log and history',
      logBody: 'The flight log beside the stage shows what went lately; History keeps everything sent and received, only on your own device. Click received text there to copy it again. Removing an entry keeps the file.',
      lookTitle: 'Six styles, Glass or Solid',
      lookBody: 'Hop, Courier, Chamber, Glide, Draft and Riso change shapes, type and the stage, not only colors. Each has a light and a dark version, and surfaces can be see-through Glass or opaque Solid.',
      updatesTitle: 'Updates from inside the app',
      updatesBody: 'Settings › About shows whether you’re up to date, with the button to act on it. Automatic updates are on by default: Hopdrop checks every six hours and downloads in the background. Every update is verified before it installs.',
      langTitle: 'Eight languages',
      langBody: 'English, 简体中文, 繁體中文, Español, Français, Deutsch, 日本語 and Português (Brasil). Hopdrop follows your system language, or you can pick one in Settings.',
      serverTitle: 'No account, no server',
      serverBody: 'There is nothing to sign up for and no server of ours. Devices find each other with mDNS and the public Mainline DHT, and Hopdrop-to-Hopdrop transfers are end-to-end encrypted.',
      platformTitle: 'macOS and Windows',
      platformBody: 'A native SwiftUI app for macOS 26 or later and a WinUI 3 app for Windows 10 (version 2004) or later, on x64 and ARM64 PCs. Both share one Rust core. iPhone, Android and Linux come later.',
      galleryTitle: 'A closer look',
      altPocket: 'The bottom of the window: the pocket holds a batch of three files, and the shelf above it shows an earlier batch already sent to Studio Mac mini.',
      capPocket: 'The pocket holds this batch; earlier ones wait on the shelf.',
      altFar: 'The Someone far away card with the pickup code “maple river orbit”, on the DHT for ten minutes and good for one use.',
      capFar: 'A three-word pickup code for someone far away.',
      altQr: 'The QR & link tab of the same card: a QR code and the invite link it holds.',
      capQr: 'Or a QR code and an invite link.',
      altLog: 'History listing eight transfers, sent and received, kept on this Mac only.',
      capLog: 'History keeps everything sent and received.',
      altSettings: 'Network settings on the back of the window: reach, relay servers, relay fallback, VPN bypass, UPnP and LocalSend compatibility.',
      capSettings: 'Flip the window over for Settings, such as the network.',
      altLook: 'Appearance settings: Auto, Light or Dark, Solid or Glass with transparency and blur, and the six styles.',
      capLook: 'Six styles, each light or dark.',
      altGlass: 'The Glide style with the Glass material: the flight log panel lets the sky behind it show through.',
      capGlass: 'Glass: surfaces let the stage show through.',
      altSolid: 'The same view with the Solid material: the flight log panel is opaque.',
      capSolid: 'Solid: the same surfaces, opaque.',
      altOrbit: 'Hopdrop on a Mac: six devices on two rings, Same network and Anywhere, around your own bubble labeled You. A batch is on its way to Studio Mac mini, the flight log is on the right, and the pocket and shelf run along the bottom.',
      allReleases: 'All releases',
      macChanges: 'What’s new for Mac',
      winChanges: 'What’s new for Windows',
      footSource: 'Source code',
      footReleases: 'Releases',
      footMacLog: 'macOS changelog',
      footWinLog: 'Windows changelog',
      footIssues: 'Report a problem',
      footSponsor: 'Sponsor',
      sponsorTitle: 'Keep Hopdrop free',
      sponsorBody: 'No ads, no account, no server of ours. If Hopdrop is useful to you, sponsoring keeps it that way.',
      sponsorButton: 'Sponsor on GitHub',
      license: 'Open source under the MIT or Apache-2.0 license, at your option.',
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
      navLabel: '网站',
      navFeatures: '功能',
      navDownload: '下载',
      navSource: '源代码',
      navSponsor: '赞助',
      lead: 'Hopdrop 是一款免费、开源的 macOS 和 Windows 应用。同一网络中的设备会自动出现；离得远的人，用三个单词的取件码、链接或二维码就能连上。',
      ctaDownload: '下载',
      ctaSource: '在 GitHub 上查看',
      featuresTitle: 'Hopdrop 能做什么',
      nearbyTitle: '身边的设备，无需设置',
      nearbyBody: '同一网络中的设备会通过 mDNS 自动出现在你的气泡周围。点一下，就能给它发文件、文件夹或一段文字。',
      farTitle: '远方的人：取件码、二维码或链接',
      farBody: '对其他人，Hopdrop 会生成一个三个单词的取件码（例如“maple river orbit”）、一个邀请链接，以及这个链接的二维码，都只能用一次，十分钟后失效。对方直接连到你，可以穿过 NAT。没有直连路径时，数据可以经由 n0 免费的公共中继传输；关掉「中继后备」即只走直连，也可以添加你自己的中继。',
      textTitle: '文件和文字',
      textBody: '可以发送文件和文件夹、剪贴板里的图片，或粘贴、输入的文字。文字到达对方时是可以复制的文本，而不是文件。',
      pocketTitle: '口袋和暂存架',
      pocketBody: '把文件放进口袋，再点一个或多个气泡，这一批就会发给每个人。口袋会一直装着，直到你开始新的一批；之前的批次留在旁边的暂存架上，可以再点一下或拖到气泡上重新发送。',
      localsendTitle: '兼容 LocalSend',
      localsendBody: '同一网络中的 LocalSend 应用也会作为设备出现，所以可以和运行 LocalSend 的手机、电脑互传文件。默认开启，可在设置中关闭。',
      visibleTitle: '由你决定谁能看到你',
      visibleBody: '可以对附近所有人可见、只对已配对设备可见，或对谁都不可见。配对时双方核对屏幕上相同的安全码；已配对的设备随时都能找到你，其他人总要先征得你同意。',
      logTitle: '飞行日志和历史记录',
      logBody: '舞台旁的飞行日志显示最近发送的内容；历史记录保存所有发送和接收的内容，只存在你自己的设备上。在那里点一下收到的文字即可再次复制。删除记录不会删除文件。',
      lookTitle: '六种风格，玻璃或不透明',
      lookBody: 'Hop、Courier、Chamber、Glide、Draft 和 Riso 改变的不只是颜色，还有形状、字体和舞台。每种风格都有浅色和深色版本，界面表面可以选择透明的「玻璃」或「不透明」。',
      updatesTitle: '在应用内更新',
      updatesBody: '「设置 › 关于」显示是否已是最新版本，并提供相应的按钮。自动更新默认开启：Hopdrop 每六小时检查一次，并在后台下载。每个更新在安装前都会经过校验。',
      langTitle: '八种语言',
      langBody: 'English、简体中文、繁體中文、Español、Français、Deutsch、日本語和 Português (Brasil)。Hopdrop 跟随系统语言，也可以在设置中自选。',
      serverTitle: '无需账号，没有服务器',
      serverBody: '不用注册，也没有我们自己的服务器。设备之间通过 mDNS 和公共的 Mainline DHT 互相找到，Hopdrop 之间的传输是端到端加密的。',
      platformTitle: 'macOS 和 Windows',
      platformBody: '原生 SwiftUI 应用，支持 macOS 26 或更高版本；WinUI 3 应用，支持 Windows 10（版本 2004）或更高版本，x64 和 ARM64 电脑均可。两者共用同一个 Rust 内核。iPhone、Android 和 Linux 版稍后推出。',
      galleryTitle: '细看',
      altPocket: '窗口底部：口袋里装着一批三个文件，上方的暂存架上是之前已发给 Studio Mac mini 的一批。',
      capPocket: '口袋装着这一批，之前的批次留在暂存架上。',
      altFar: '「远方的人」卡片，取件码是“maple river orbit”，在 DHT 上保留十分钟，只能用一次。',
      capFar: '给远方的人一个三个单词的取件码。',
      altQr: '同一张卡片的「二维码和链接」页：一个二维码和它所包含的邀请链接。',
      capQr: '也可以用二维码和邀请链接。',
      altLog: '历史记录列出八次传输，有发送也有接收，只保存在这台 Mac 上。',
      capLog: '历史记录保存所有发送和接收的内容。',
      altSettings: '窗口背面的网络设置：连接范围、中继服务器、中继后备、绕过 VPN、UPnP 和 LocalSend 兼容。',
      capSettings: '把窗口翻过来就是设置，例如网络设置。',
      altLook: '外观设置：自动、浅色或深色，不透明或玻璃（可调透明度和模糊），以及六种风格。',
      capLook: '六种风格，每种都有浅色和深色。',
      altGlass: 'Glide 风格配「玻璃」材质：飞行日志面板透出后面的天空。',
      capGlass: '玻璃：表面透出后面的舞台。',
      altSolid: '同一画面配「不透明」材质：飞行日志面板不再透明。',
      capSolid: '不透明：同样的表面，不再透明。',
      altOrbit: 'Mac 上的 Hopdrop：六台设备分布在「同一网络」和「任何地方」两圈轨道上，围绕着标有“你”的自己的气泡。一批文件正发往 Studio Mac mini，右侧是飞行日志，底部是口袋和暂存架。',
      allReleases: '所有版本',
      macChanges: 'Mac 版更新内容',
      winChanges: 'Windows 版更新内容',
      footSource: '源代码',
      footReleases: '版本发布',
      footMacLog: 'macOS 更新日志',
      footWinLog: 'Windows 更新日志',
      footIssues: '报告问题',
      footSponsor: '赞助',
      sponsorTitle: '让 Hopdrop 一直免费',
      sponsorBody: '没有广告，不用账号，也没有我们的服务器。如果 Hopdrop 对你有用，你的赞助能让它一直这样。',
      sponsorButton: '在 GitHub 上赞助',
      license: '开源，采用 MIT 或 Apache-2.0 许可证，任选其一。',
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
  document.querySelectorAll('[data-i18n-alt]').forEach(function (el) { el.alt = t(el.getAttribute('data-i18n-alt')); });
  document.querySelectorAll('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });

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
        // Other ARM devices, such as Apple silicon Macs, get x64 first: most PCs are x64.
        var main = r && r.main, alt = r && r.alt, altText = 'windowsArm';
        if (k === 'windows' && platform === 'windows' && isArm && alt) { main = r.alt; alt = r.main; altText = 'windowsX64'; }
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
