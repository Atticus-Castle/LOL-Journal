# 峡谷思路志 · LOL-Journal

一本面向《英雄联盟》玩家的中文战术图鉴。每节从一局游戏里常见的犹豫写起，用正文和地图标注解释当时能看到什么、可以做什么，以及哪个变化会让你收手。[进入网站](https://atticus-castle.github.io/LOL-Journal/)

## 从一个局面读起

通用篇是一篇按小标题展开的长文。下面三个入口都可以直接跳到对应的图文讲解。

| 小节 | 读图时看什么 |
| --- | --- |
| [兵线与回城](https://atticus-castle.github.io/LOL-Journal/#/guide/all/wave) | 对照塔外和塔下的两波兵，判断自己离开后，对手能在哪里接线。 |
| [信息与风险](https://atticus-castle.github.io/LOL-Journal/#/guide/all/info) | 在同一处河道辨认敌方打野的当前位置、最后露头的位置和推测范围。 |
| [地图资源交换](https://atticus-castle.github.io/LOL-Journal/#/guide/all/exchange) | 小龙争不了时，看另一侧的兵线、可到场的人和退路，判断哪一项收益来得及拿。 |

首页的「选择你的位置」会打开五个分路入口。每个位置各有一篇长文，可以在阅读途中切换，也可以直接进入：[上单](https://atticus-castle.github.io/LOL-Journal/#/role/top) · [打野](https://atticus-castle.github.io/LOL-Journal/#/role/jungle) · [中单](https://atticus-castle.github.io/LOL-Journal/#/role/mid) · [下路](https://atticus-castle.github.io/LOL-Journal/#/role/bot) · [辅助](https://atticus-castle.github.io/LOL-Journal/#/role/support)

阅读时向上滑动可调出顶部目录。「收藏本节」和首页「继续阅读」使用当前浏览器的本地存储，上次读到的位置按小节记录。

## 本地预览

网站使用原生 HTML、CSS 和 JavaScript。安装 Python 3 后，在克隆下来的仓库根目录运行以下命令。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

浏览器打开 [本地首页](http://127.0.0.1:8000/)。修改文件后刷新页面即可预览。

## 内容与素材维护

- `index.html` 是网页入口，负责载入样式和脚本。`app.js` 处理首页、文章搜索和页面路由。
- `handbook.js` 管理通用篇与五个分路的章节顺序、目录、收藏和章内跳转。`data.js` 提供分路与文章基础数据。
- 图文专题采用独立的脚本和样式。调整示意图时，一起检查对应正文、图例以及手机上的标签是否仍与图中局面一致。
- `assets/` 存放地图和英雄美术。加入游戏截图或地图底图时，在 `assets/credits.html` 记录来源与适用版本，并区分官方原图与本站教学标注。[美术来源与署名](https://atticus-castle.github.io/LOL-Journal/assets/credits.html)

## 发布到 GitHub Pages

本仓库从 `main` 分支的根目录直接发布静态文件，设置位于 **Settings → Pages → Deploy from a branch → main → / (root)**。把预览通过的改动提交并推送到 `main` 后，GitHub Pages 会自动部署。可以在 [Actions](https://github.com/Atticus-Castle/LOL-Journal/actions) 中查看发布状态。

峡谷思路志为非官方教学项目。《英雄联盟》及相关游戏美术归 Riot Games 所有。
