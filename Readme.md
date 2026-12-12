# Open the URL Right Now 🔗

A userscript that skips the outbound-link interstitials ("您即将离开…" / "安全提示") on 80+ websites and takes you straight to the destination.

自动跳过知乎、掘金、CSDN、Gitee、简书、微博、QQ、微信、Steam、Google、YouTube 等网站的外链中转页 / 安全提示页，直接打开目标地址。

## 📥 安装

先安装脚本管理器：**Tampermonkey**（Chrome / Edge / Firefox）或 **Userscripts**（Safari）。

👉 **[安装 Open the URL Right Now](https://raw.githubusercontent.com/skymagician/Open-the-URL-Right-Now-UserScript/main/Open-the-URL-Right-Now.user.js)**

## ✨ 设计原则

本脚本受 [Open the F\*\*king URL Right Now](https://greasyfork.org/scripts/412612)（作者 OldPanda，GPLv3）启发，沿用了它的站点规则列表，但重写了实现，目标是**不让任何网站因为这个脚本而出问题**：

- **只做跳转，不改页面**：只在中转页本身生效。不对普通页面做链接化、强制加载图片、拦截点击事件或覆盖站点全局函数——这些正是原脚本导致微信文章排版错乱、部分网站按钮/菜单失灵的原因。
- **不进 iframe**（`@noframes`），不申请任何特权（`@grant none`）。
- **目标地址严格校验**：只接受 `http(s)`；没有协议的文本只有"像域名"时才补 `https://`；从页面元素读出的地址必须显式带协议且是外站。
- **防循环跳转**：短时间内重复进入同一中转页会自动停手。
- **兼容脚本渲染的中转页**：等待目标元素出现（有超时），而不是只检查一次。
- **Base64 目标按 UTF-8 解码**，含中文的地址不会乱码。

## 🌐 支持的网站（部分）

知乎、掘金、CSDN、GitCode、Gitee、简书、少数派、豆瓣、微博 / t.cn、QQ / QQ 邮箱 / 腾讯文档 / 腾讯云开发者 / 兔小巢、微信开发者社区 / 企业微信 / 微信安全提示、百度贴吧、爱企查、天眼查、企查查、哔哩哔哩、力扣、牛客、语雀、石墨、金山文档、开源中国、InfoQ、阿里云开发者社区、爱发电、Steam、Google、YouTube、LinkedIn、Instagram、Telegram、pixiv、CurseForge、GameBanana、AtCoder、巴哈姆特、MC 百科、洛谷、NodeSeek 等。完整列表见脚本中的 `@match`。

## ⚠️ 相比原脚本移除的功能

以下功能会修改普通页面或拦截点击，容易引发网站异常，因此未保留：

- 微信公众号文章的纯文本网址链接化、强制加载图片
- NGA / acgrip / 360doc / 2libra / 阿里云帮助中心 / 腾讯问卷 的外链点击处理
- blzxteam（依赖混淆类名，极易失效）

## 🐞 反馈

某个中转页失效或有新的中转页需要支持？欢迎 [提交 Issue](https://github.com/skymagician/Open-the-URL-Right-Now-UserScript/issues)，附上中转页地址即可。

## 📄 许可

[GPL-3.0](LICENSE)
