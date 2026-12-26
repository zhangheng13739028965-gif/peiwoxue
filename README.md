# 陪我学 · PeiWoXue

**把提示拿掉以后，孩子还能自己做吗？**

陪我学探索低门槛、可自主学习的一对一辅导。先自己试，卡住时给图形提示，再换一道题独立检验。这里公开的是原创可运行体验课与教学动画，并非全部线上系统或完整小学课程。

## 立即体验

- [凑十体验课](index.html)：第一次答题记录、十格提示、无提示换题、隔天复测、家长查看。
- [讲解动画馆](animations/index.html)：折盒子三题、凑十两题、35 秒数轴加减法静音字幕短片。
- 无需 API Key、账号、服务器或付费。网页在当前浏览器本地保存练习结果，家长页不是身份验证账户。可从家长页清除记录。

解压或克隆仓库后双击 index.html；也可通过任意静态 HTTP 服务访问。
建议通过本地服务运行：在仓库根目录执行
```sh
python -m http.server 8000
```
打开浏览器的 http://localhost:8000/ 。

## 开发和验证

```sh
npm install --no-save --package-lock=false playwright@1.66.1
npx playwright install chromium
node qa.cjs
node qa-animations.cjs
```

浏览器没有适合的本地普通话语音时，可直接看题；没有远程语音或云端推理。数轴短片保留原画面和字幕，去除未纳入开放许可的声音。可在安装 Pillow、FFmpeg 后使用动画生成器重新渲染；中文字体需由使用者自行合法安装。

## 目录

- index.html — 原创凑十互动体验课
- animations/ — 独立动画示例、静音字幕视频及其生成源码
- qa.cjs — 独立测试（模拟练习，无真实孩子记录）
- LICENSE / ASSET_LICENSE.md — 开源代码与原创动画素材的许可边界

## 许可与边界

程序为 [MIT](LICENSE)，原创视频/字幕媒体采用 [CC BY 4.0](ASSET_LICENSE.md)。
本版本不含专有教材、完整知识图谱、来源不明的第三方素材、生产配置、真实孩子资料及配音；现阶段不承诺覆盖全部学科，也不替代老师。

欢迎提交适龄练习、交互讲解和可复现的问题反馈。请不要在公开 Issues 中上传真实儿童姓名、照片、学情或账号。

---

PeiWoXue is an open-source, local-first learning demo: a make-ten lesson with progressive hints and independent transfer practice, plus original instructional animations. It is not a complete commercial platform or a full curriculum.
