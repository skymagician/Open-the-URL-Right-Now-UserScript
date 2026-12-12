// ==UserScript==
// @name         Open the URL Right Now
// @namespace    https://github.com/skymagician/Open-the-URL-Right-Now-UserScript
// @version      1.0.0
// @description  自动跳过各网站的外链中转页 / 安全提示页，直达目标地址。只在中转页本身生效，不改动普通页面的 DOM 和点击事件。
// @author       skymagician
// @license      GPL-3.0
// @homepageURL  https://github.com/skymagician/Open-the-URL-Right-Now-UserScript
// @supportURL   https://github.com/skymagician/Open-the-URL-Right-Now-UserScript/issues
// @downloadURL  https://raw.githubusercontent.com/skymagician/Open-the-URL-Right-Now-UserScript/main/Open-the-URL-Right-Now.user.js
// @updateURL    https://raw.githubusercontent.com/skymagician/Open-the-URL-Right-Now-UserScript/main/Open-the-URL-Right-Now.user.js
// @run-at       document-start
// @noframes
// @grant        none
// @match        *://c.pc.qq.com/*
// @match        *://iphone.myzaker.com/zaker/link.php*
// @match        *://link.zhihu.com/*
// @match        *://t.cn/*
// @match        *://t.techlife.app/*
// @match        *://www.360doc.cn/outlink.html*
// @match        *://redir.yy.duowan.com/warning.php*
// @match        *://*.infoq.cn/link*
// @match        *://aiqicha.baidu.com/safetip*
// @match        *://www.aiqicha.com/safetip*
// @match        *://afdian.com/link*
// @match        *://afdian.net/link*
// @match        *://api.himcbbs.com/refer/*
// @match        *://ask.latexstudio.net/go/index*
// @match        *://atcoder.jp/jump*
// @match        *://blog.51cto.com/transfer*
// @match        *://cloud.tencent.com/developer/tools/blog-entry*
// @match        *://cnb.cool/110*
// @match        *://cnb.cool/goto*
// @match        *://developers.weixin.qq.com/community/middlepage/href*
// @match        *://developer.aliyun.com/redirect*
// @match        *://docs.qq.com/scenario/link.html*
// @match        *://forum.mczwlt.net/outgoing*
// @match        *://gamebanana.com/linkfilter*
// @match        *://game.bilibili.com/linkfilter/*
// @match        *://gitee.com/link*
// @match        *://hd.nowcoder.com/link.html*
// @match        *://hellogithub.com/periodical/statistics/click*
// @match        *://jump2.bdimg.com/safecheck/index*
// @match        *://leetcode.cn/link/*
// @match        *://link.csdn.net/*
// @match        *://link.gitcode.com/*
// @match        *://link.juejin.cn/*
// @match        *://link.ld246.com/forward*
// @match        *://link.logonews.cn/*
// @match        *://link.mcmod.cn/target/*
// @match        *://link.uisdc.com/*
// @match        *://mail.qq.com/cgi-bin/readtemplate*
// @match        *://mp.weixin.qq.com/s?*
// @match        *://open.work.weixin.qq.com/wwopen/uriconfirm*
// @match        *://ref.gamer.com.tw/redir.php*
// @match        *://shimo.im/outlink/*
// @match        *://sspai.com/link*
// @match        *://steamcommunity.com/linkfilter/*
// @match        *://support.qq.com/product*
// @match        *://txc.qq.com/product*
// @match        *://t.me/iv*
// @match        *://tieba.baidu.com/mo/q/checkurl*
// @match        *://unsafelink.com/*
// @match        *://weibo.cn/sinaurl*
// @match        *://weixin110.qq.com/cgi-bin/mmspamsupport-bin/newredirectconfirmcgi*
// @match        *://www.baike.com/redirect_link*
// @match        *://www.bilibili.com/york/link-middle-page*
// @match        *://www.bookmarkearth.com/view/*
// @match        *://www.chinaz.com/go.shtml*
// @match        *://www.coolapk.com/link*
// @match        *://www.curseforge.com/linkout*
// @match        *://www.douban.com/link2/*
// @match        *://www.gcores.com/link*
// @match        *://www.google.com/url*
// @match        *://www.iplaysoft.com/link/*
// @match        *://www.instagram.com/linkshim/*
// @match        *://www.jianshu.com/go-wild*
// @match        *://www.kdocs.cn/etapps/query/link*
// @match        *://www.kookapp.cn/go-wild.html*
// @match        *://www.linkedin.com/safety/go*
// @match        *://www.luogu.com.cn/article/*
// @match        *://www.luogu.com.cn/discuss/*
// @match        *://www.luogu.com.cn/paste/*
// @match        *://www.mczwlt.net/go-external*
// @match        *://www.nodeseek.com/jump*
// @match        *://www.oschina.net/action/GoToLink*
// @match        *://www.pixiv.net/jump.php*
// @match        *://www.qcc.com/web/transfer-link*
// @match        *://www.skland.com/third-link*
// @match        *://www.tianyancha.com/security*
// @match        *://www.xgw4.com/qqdl.html*
// @match        *://www.yuque.com/r/goto*
// @match        *://www.youtube.com/redirect*
// @match        *://wx.mail.qq.com/xmspamcheck/xmsafejump*
// ==/UserScript==

/*
 * 设计原则（相对原版 "Open the F**king URL Right Now" 的改动）：
 *  1. 只做"跳转"，不做"改造"：不再给微信文章做链接化 / 强制加载图片，
 *     不再在 document 捕获阶段 stopPropagation（这会吞掉站点自己的点击逻辑），
 *     不再覆盖 NGA 的 ubbcode 等站点全局函数。这些是"网站异常"的主要来源。
 *  2. @noframes：不在 iframe 里运行，避免嵌入的中转页把父页面/子框架带跑。
 *  3. 目标地址严格校验：只接受 http(s)；从页面 DOM 里读出来的地址必须带协议且是外站。
 *  4. 防循环：同一中转地址短时间内重复触发就停手，避免目标站又跳回来造成死循环。
 *  5. 需要读 DOM 的规则会等待元素出现（有超时），而不是只在 DOMContentLoaded 查一次。
 *  6. Base64 目标按 UTF-8 解码，支持 URL-safe 变体；含中文的地址不会乱码。
 */

(() => {
  'use strict';

  const TAG = '[外链直达]';
  const here = new URL(location.href);
  if (!/^https?:$/.test(here.protocol)) return;

  /* ---------------- 工具函数 ---------------- */

  function decodeBase64(input) {
    let s = String(input).trim().replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    const bin = atob(s);
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return new TextDecoder('utf-8').decode(bytes);
  }

  function safeDecodeURIComponent(s) {
    try {
      return decodeURIComponent(s);
    } catch {
      return null;
    }
  }

  const BARE_HOST_RE =
    /^(?:localhost|(?:[a-z\d¡-￿](?:[a-z\d¡-￿-]*[a-z\d¡-￿])?\.)+[a-z¡-￿][a-z\d¡-￿-]*)(?::\d{1,5})?(?:[/?#]|$)/i;

  /**
   * 把原始字符串规范化成可跳转的 http(s) 地址；不合法时返回 null。
   * strict: 必须显式带 http(s):// 或 //（用于从页面文字/DOM 中提取的地址）
   * external: 目标主机必须与当前主机不同
   */
  function normalize(raw, { strict = false, external = false } = {}) {
    if (typeof raw !== 'string') return null;
    let t = raw.trim();
    if (!t || t.length > 8192) return null;

    // 处理被多次编码的 https%3A%2F%2F...
    for (let i = 0; i < 3 && /^https?%(?:25)*3a/i.test(t); i++) {
      t = safeDecodeURIComponent(t);
      if (t == null) return null;
    }

    if (t.startsWith('//')) t = 'https:' + t;

    if (!/^[a-z][a-z\d+.-]*:/i.test(t)) {
      // 没有协议：只有"看起来像域名"且非 strict 时才补 https://
      if (strict || /\s/.test(t) || !BARE_HOST_RE.test(t)) return null;
      t = 'https://' + t;
    }

    let u;
    try {
      u = new URL(t);
    } catch {
      return null;
    }
    if (!/^https?:$/.test(u.protocol) || !u.hostname) return null;
    if (u.href === here.href) return null;
    if (external && u.hostname === here.hostname) return null;
    return u.href;
  }

  /* ---------------- 防循环 ---------------- */

  const GUARD_KEY = 'open-url-safe:guard';
  const GUARD_WINDOW_MS = 15000;

  function guardAllows() {
    try {
      const now = Date.now();
      const list = JSON.parse(sessionStorage.getItem(GUARD_KEY) || '[]').filter(
        (e) => e && now - e.t < GUARD_WINDOW_MS
      );
      const hits = list.filter((e) => e.u === here.href).length;
      if (hits >= 2) {
        console.warn(TAG, '短时间内重复进入同一中转页，疑似循环跳转，已停止：', here.href);
        return false;
      }
      list.push({ u: here.href, t: now });
      sessionStorage.setItem(GUARD_KEY, JSON.stringify(list.slice(-20)));
    } catch {
      /* sessionStorage 不可用时不做防护，但也不影响跳转 */
    }
    return true;
  }

  let navigated = false;
  function go(raw, opts) {
    if (navigated) return true;
    const to = normalize(raw, opts);
    if (!to) return false;
    if (!guardAllows()) {
      navigated = true; // 不再尝试
      return true;
    }
    navigated = true;
    console.info(TAG, here.href, '→', to);
    location.replace(to);
    return true;
  }

  /* ---------------- 规则 ---------------- */

  // 1) 参数型：目标地址直接在查询参数里（document-start 立即跳转，页面几乎不会渲染）
  //    [host(s), path(string|RegExp), param(s), options]
  const Q = [
    ['aiqicha.baidu.com', '/safetip', 'target'],
    ['www.aiqicha.com', '/safetip', 'target'],
    [['afdian.net', 'afdian.com'], '/link', 'target'],
    ['atcoder.jp', '/jump', 'url'],
    ['www.baike.com', '/redirect_link', 'url'],
    ['www.bilibili.com', '/york/link-middle-page', 'redirect_url'],
    ['www.chinaz.com', '/go.shtml', 'url'],
    ['www.coolapk.com', '/link', 'url'],
    ['link.csdn.net', '/', 'target'],
    ['cnb.cool', /^\/(?:goto|110)\/?$/, 'url'],
    ['link.ld246.com', '/forward', 'goto'],
    ['developer.aliyun.com', '/redirect', 'target'],
    ['www.360doc.cn', '/outlink.html', 'url'],
    ['www.douban.com', '/link2/', 'url'],
    ['gamebanana.com', '/linkfilter', 'url'],
    ['game.bilibili.com', '/linkfilter/', 'url'],
    ['ref.gamer.com.tw', '/redir.php', 'url'],
    ['www.gcores.com', '/link', 'target'],
    ['link.gitcode.com', '/', 'target'],
    ['gitee.com', '/link', 'target'],
    ['www.google.com', '/url', ['q', 'url']],
    ['hellogithub.com', '/periodical/statistics/click', 'target'],
    ['api.himcbbs.com', '/refer/', 'url'],
    [['xie.infoq.cn', 'www.infoq.cn'], '/link', 'target'],
    ['www.instagram.com', '/linkshim/', 'u'],
    ['www.jianshu.com', '/go-wild', 'url'],
    ['link.juejin.cn', '/', 'target'],
    ['www.kdocs.cn', '/etapps/query/link', 'target'],
    ['www.kookapp.cn', '/go-wild.html', 'url'],
    ['ask.latexstudio.net', '/go/index', 'url'],
    ['www.linkedin.com', '/safety/go', 'url'],
    ['link.logonews.cn', '/', 'url'],
    ['www.mczwlt.net', '/go-external', 'url'],
    ['forum.mczwlt.net', '/outgoing', 'url'],
    ['www.nodeseek.com', '/jump', 'to'],
    ['hd.nowcoder.com', '/link.html', 'target'],
    ['www.oschina.net', '/action/GoToLink', 'url'],
    ['www.qcc.com', '/web/transfer-link', 'link'],
    ['c.pc.qq.com', /^\/(?:middleb|middlect|middlem|index)\.html$/, 'pfurl'],
    ['mail.qq.com', '/cgi-bin/readtemplate', 'gourl'],
    ['wx.mail.qq.com', '/xmspamcheck/xmsafejump', 'url'],
    ['www.skland.com', '/third-link', 'target'],
    ['shimo.im', /^\/outlink\/(?:black|gray)\/?$/, 'url'],
    ['sspai.com', '/link', 'target'],
    ['steamcommunity.com', '/linkfilter/', ['url', 'u']],
    ['t.me', '/iv', 'url'],
    ['cloud.tencent.com', '/developer/tools/blog-entry', 'target'],
    ['www.tianyancha.com', '/security', 'target'],
    ['tieba.baidu.com', '/mo/q/checkurl', 'url'],
    ['link.uisdc.com', '/', 'redirect'],
    ['developers.weixin.qq.com', '/community/middlepage/href', 'href'],
    ['open.work.weixin.qq.com', '/wwopen/uriconfirm', 'uri'],
    ['www.yuque.com', '/r/goto', 'url'],
    ['www.youtube.com', '/redirect', 'q'],
    ['redir.yy.duowan.com', '/warning.php', 'url'],
    ['link.zhihu.com', '/', 'target'],
    [['txc.qq.com', 'support.qq.com'], /^\/products?\/\d+\/link-jump\/?$/, 'jump'],
    ['www.curseforge.com', '/linkout', 'remoteUrl'],
    ['leetcode.cn', '/link/', 'target'],
    ['docs.qq.com', '/scenario/link.html', ['url', 'u']],
    ['www.xgw4.com', '/qqdl.html', 'url', { base64: true }],
    ['iphone.myzaker.com', '/zaker/link.php', 'url', { base64: true }],
  ];

  // 2) 地址型：目标藏在路径 / hash / 整个 query 里
  const U = [
    {
      host: 'blog.51cto.com',
      path: '/transfer',
      get: (u) => safeDecodeURIComponent(u.search.slice(1)),
    },
    {
      host: 'ref.gamer.com.tw',
      path: /^\/redir\.php\/url=/,
      get: (u) => safeDecodeURIComponent(u.href.split('/redir.php/url=')[1] || ''),
    },
    {
      host: 'link.mcmod.cn',
      path: /^\/target\/./,
      get: (u) => decodeBase64(u.pathname.slice('/target/'.length)),
    },
    {
      host: 'www.pixiv.net',
      path: '/jump.php',
      get: (u) =>
        u.searchParams.get('url') || safeDecodeURIComponent(u.search.slice(1).replace(/=$/, '')),
    },
    {
      host: 'c.pc.qq.com',
      path: /^\/(?:ios|pc|android)\.html$/,
      get: (u) => {
        // 这里的 url 参数常常没编码，直接取 url= 之后的全部内容
        const raw = u.search.match(/(?:^\?|&)url=(.*)$/)?.[1];
        if (raw && /^https?:\/\//i.test(raw)) return raw + u.hash;
        return u.searchParams.get('url');
      },
    },
    {
      host: 't.techlife.app',
      path: '/',
      get: (u) => (u.hash.startsWith('#/') ? decodeBase64(u.hash.slice(2)) : null),
    },
    {
      host: 'unsafelink.com',
      path: /^\/./,
      get: (u) => u.href.slice(u.origin.length + 1),
      opts: { strict: true },
    },
    {
      host: ['weibo.cn', 't.cn'],
      path: /^\/(?:sinaurl)?/,
      get: (u) => u.searchParams.get('u') || u.searchParams.get('toasturl'),
      post: stripWeiboFlag,
    },
  ];

  // 3) 页面型：目标只出现在页面元素里。只接受"带协议的外站地址"，并等待元素出现。
  const D = [
    { host: 'www.bookmarkearth.com', path: /^\/view\//, sel: 'p.link' },
    { host: 'www.iplaysoft.com', path: '/link/', sel: '#targetUrl a', attr: 'href' },
    { host: 'www.luogu.com.cn', path: /^\/(?:paste|discuss|article)\//, sel: '#url' },
    { host: 'jump2.bdimg.com', path: '/safecheck/index', sel: '.btn', attr: 'href' },
    {
      host: 'weixin110.qq.com',
      path: '/cgi-bin/mmspamsupport-bin/newredirectconfirmcgi',
      sel: '.weui-msg__desc',
    },
    { host: 'mp.weixin.qq.com', path: '/s', sel: '#js_access_msg', attr: 'href' },
    {
      host: ['t.cn', 'weibo.cn'],
      path: /^\/(?:sinaurl)?/,
      sel: ['#textline', '.wrap .link', '.open-url a[href]'],
      post: stripWeiboFlag,
    },
  ];

  function stripWeiboFlag(target) {
    try {
      const u = new URL(target);
      u.searchParams.delete('continueFlag');
      return u.href;
    } catch {
      return target;
    }
  }

  /* ---------------- 匹配 ---------------- */

  function hostOk(h) {
    return (Array.isArray(h) ? h : [h]).includes(here.hostname);
  }

  function pathOk(p) {
    const path = here.pathname;
    if (p instanceof RegExp) return p.test(path);
    if (path === p) return true;
    // 容忍末尾斜杠差异：/link 与 /link/
    return path.replace(/\/+$/, '') === p.replace(/\/+$/, '') && p !== '/';
  }

  function tryQueryRules() {
    for (const [host, path, params, opt = {}] of Q) {
      if (!hostOk(host) || !pathOk(path)) continue;
      for (const name of Array.isArray(params) ? params : [params]) {
        let v = here.searchParams.get(name);
        if (!v) continue;
        if (opt.base64) {
          try {
            v = decodeBase64(v);
          } catch {
            continue;
          }
        }
        if (go(v)) return true;
      }
    }
    return false;
  }

  function tryUrlRules() {
    for (const r of U) {
      if (!hostOk(r.host) || !pathOk(r.path)) continue;
      let v;
      try {
        v = r.get(here);
      } catch (e) {
        console.warn(TAG, '解析失败', e);
        continue;
      }
      if (!v) continue;
      if (r.post) v = r.post(v);
      if (go(v, r.opts)) return true;
    }
    return false;
  }

  function readTarget(rule) {
    for (const sel of Array.isArray(rule.sel) ? rule.sel : [rule.sel]) {
      const el = document.querySelector(sel);
      if (!el) continue;
      const raw = rule.attr ? el.getAttribute(rule.attr) : el.textContent;
      if (!raw) continue;
      const v = rule.post ? rule.post(raw.trim()) : raw.trim();
      if (normalize(v, { strict: true, external: true })) return v;
    }
    return null;
  }

  function watchDomRules() {
    const rules = D.filter((r) => hostOk(r.host) && pathOk(r.path));
    if (!rules.length) return;

    let observer = null;
    let timer = 0;
    const stop = () => {
      observer?.disconnect();
      observer = null;
      clearTimeout(timer);
    };
    const check = () => {
      if (navigated) return stop();
      for (const r of rules) {
        const v = readTarget(r);
        if (v && go(v, { strict: true, external: true })) return stop();
      }
    };

    // 等 HTML 解析完成后再读，避免读到只解析了一半的文字
    const start = () => {
      check();
      if (navigated) return;
      // 之后再观察一小段时间，兼容由脚本渲染出目标地址的页面
      observer = new MutationObserver(check);
      observer.observe(document.documentElement || document, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ['href'],
      });
      timer = setTimeout(stop, 8000);
    };

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', start, { once: true });
    } else {
      start();
    }
  }

  /* ---------------- 入口 ---------------- */

  try {
    if (tryQueryRules() || tryUrlRules()) return;
    watchDomRules();
  } catch (e) {
    console.warn(TAG, e);
  }
})();
