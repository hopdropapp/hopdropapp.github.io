// Shared by every page. No analytics, no third-party requests.
(function () {
  // Fill these in as each build ships. null shows "Coming soon".
  var DOWNLOADS = {
    mac: null,      // e.g. https://apps.apple.com/app/id… or a GitHub Releases .dmg
    ios: null,      // https://apps.apple.com/app/id…
    android: null,  // https://play.google.com/store/apps/details?id=…
    windows: null,  // e.g. a GitHub Releases installer
    linux: null     // e.g. a GitHub Releases AppImage or .deb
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

  // Platform cards: <div class="platforms" data-platforms></div>
  var NAMES = { mac: 'macOS', ios: 'iPhone & iPad', android: 'Android', windows: 'Windows', linux: 'Linux' };
  document.querySelectorAll('[data-platforms]').forEach(function (box) {
    Object.keys(NAMES).forEach(function (k) {
      var href = DOWNLOADS[k];
      var el = document.createElement(href ? 'a' : 'div');
      el.className = 'platform' + (k === platform ? ' current' : '');
      if (href) { el.href = href; el.rel = 'noopener'; }
      var b = document.createElement('b'); b.textContent = NAMES[k];
      var s = document.createElement('span'); s.className = 'small';
      s.textContent = (href ? t('download') : t('soon')) + (k === platform ? ' · ' + t('thisDevice') : '');
      el.appendChild(b); el.appendChild(s);
      box.appendChild(el);
    });
  });

  window.Hopdrop = { t: t, platform: platform, inAppBrowser: inAppBrowser, downloads: DOWNLOADS };
})();
