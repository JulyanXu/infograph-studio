![Infograph Studio 信息图创作工作室](assets/showcase/cover.png)

# Infograph Studio · 交互式信息图创作

[在线设计工作台](https://julyanxu.github.io/infograph-studio/#designer) · [浏览风格图册](https://julyanxu.github.io/infograph-studio/#gallery) · [下载技能包](https://github.com/JulyanXu/infograph-studio/archive/refs/heads/main.zip) · [反馈与建议](https://github.com/JulyanXu/infograph-studio/issues)

把一个主题、一篇长文或一份笔记做成信息图。你决定要讲什么、用几张图讲、让读者怎样看。技能调用当前 Agent 的生图模型，交付 PNG 成图、逐图文案和实际用到的资料来源。

<a name="buffett-case"></a>

## 人物故事案例 ·《巴菲特的一生》

一封每股少了 12.5 美分的回购信，怎么让巴菲特买下了一家纺织公司？创作者选了「人物故事」方向和「自然观察手记」预设，把这封信与少年时的第一笔股票、喜诗糖果的一次谈价、晚年写给孩子的捐赠安排画成四页。点击水彩插图可看 1200 × 1500 的 PNG 原图。

| 奥马哈少年的第一笔股票 | 每股差了 12.5 美分 |
| --- | --- |
| [![少年巴菲特卖口香糖，送报用的自行车停在一旁](assets/examples/buffett/01-omaha.webp)](assets/examples/buffett/01-omaha.png) | [![巴菲特在织机旁读回购信](assets/examples/buffett/02-textile-mill.webp)](assets/examples/buffett/02-textile-mill.png) |
| **一盒巧克力值多少钱？** | **留给孩子的一条规矩** |
| [![巴菲特与芒格在喜诗糖果的柜台前看店员包起礼盒](assets/examples/buffett/03-sees-candies.webp)](assets/examples/buffett/03-sees-candies.png) | [![晚年巴菲特在摆着家人照片的书桌前写信](assets/examples/buffett/04-legacy.webp)](assets/examples/buffett/04-legacy.png) |

想读清谈价的来龙去脉，可以按页查到伯克希尔的股东信和相关资料。想用同样的笔触讲另一个人的故事，可以从这套水彩铅笔预设开始。[逐图文案与资料来源](assets/examples/buffett/story.md) · [自然观察手记风格配方](references/presets.md#field-notes)

## 同一份内容，给不同读者看

![地图读法分别为儿童共读、手机阅读与会议投影重排](assets/showcase/format-comparison.jpg)

儿童共读版用物件和大字帮助指认；手机版把要点排成一列；会议版把三个要点并排放在同一屏。这三张实际样图保留同一份核心文案，可分别查看[共读原图](assets/examples/family-portrait.png)、[手机原图](assets/examples/public-mobile.png)和[投影原图](assets/examples/meeting-wide.png)。

下载项目后打开 [index.html](index.html)，进入「配置设计方案」。选一款画风，再套用场景或逐项调整读者、版式、画幅、配色、密度和大字易读。页面会显示构图示意，并生成可直接交给 Agent 的设计指令。有关选择的具体理由和适用边界，见[设计选择指南](references/design-guide.md)与[一手研究资料](references/design-research.md)。

| 快捷场景 | 默认版式与画幅 | 适合的阅读任务 |
| --- | --- | --- |
| 儿童课堂 | 焦点标注，4:5 | 成人与孩子边指物件、边读标签 |
| 手机科普 | 分组单列，9:16 | 小屏上逐项理解独立要点 |
| 会议投影 | 并排对照，16:9 | 同屏查看几个对象的共同维度 |
| 纸面速查 | 分组网格，A4 竖版 | 专业读者在黑白讲义上查找、勾对细节 |

## 从一张概览到一组练习

| 地图概览 | 练习一 · 找北方 | 练习二 · 认图例 |
| --- | --- | --- |
| [![概览图](assets/examples/family-portrait.webp)](assets/examples/family-portrait.png) | [![找北方](assets/examples/series-north.webp)](assets/examples/series-north.png) | [![认图例](assets/examples/series-legend.webp)](assets/examples/series-legend.png) |

制作两张练习页时，分别把同一张已校对的概览图作为视觉参考，沿用暖白纸面、朱红标题和黄色标签。每张有自己的任务和插图。也可用一张最能代表内页的图作整组参考。

- **复用品牌主题。** 在工作台中指定底色、文字色、强调色和标题、正文字体。导出主题 JSON 后，下个项目可以直接导入。主题只记录视觉规则。
- **为参考图分工。** 在「制作与返修」里填入素材名称与用途，例如第一张只借用构图，第二张提供主体。实际图片随制作指令一起交给 Agent。
- **单独返修。** 选「单张返修」，说明原图、要改的位置和需要保留的内容。Agent 为该页另存候选，校对通过后再作为当前版本。

上游技能的对照、取舍与固定提交链接见 [GitHub 生图与设计技能研究](references/github-skills.md)。实际操作示例见[制作与返修指南](references/production.md)。

## 用同一份文案挑风格

24 款固定样图共用《读懂一张地图》的文案，让你直接比较画面怎样引导阅读。比如给新手学认路，可看「公共图符」的一符一义。给孩子演示地图模型，可以看「木块教具」怎样摆放部件。展开下方六个分类，点击缩略图可看 PNG 原图。

工作台支持把风格分类、阅读任务和关键词一起筛选。例如选「摄影影像」和「讲故事」，再搜「胶片」即可找到摄影接触印样。下载后打开仓库根目录的 index.html 也能筛选。[打开在线图册](https://julyanxu.github.io/infograph-studio/#gallery) · [了解预设的取舍依据](references/preset-curation.md)

![六类风格、二十四款样图总览](assets/showcase/style-index.jpg)

<details>
<summary><strong>手绘插画</strong>　自然观察手记 · 水墨山水 · 冒险分镜 · 黑板粉笔</summary>

<table><tr>
<td width="50%" valign="top"><a href="assets/presets/field-notes.png"><img src="assets/showcase/field-notes.webp" alt="自然观察手记的地图样图" width="100%"></a><br><strong>自然观察手记</strong><br>水彩铅笔与手写批注，适合围绕一个主体讲解细节。</td>
<td width="50%" valign="top"><a href="assets/presets/ink-wash.png"><img src="assets/showcase/ink-wash.webp" alt="水墨山水的地图样图" width="100%"></a><br><strong>水墨山水</strong><br>浓淡墨色区分主次，留出的纸白用来安放短句。</td>
</tr><tr>
<td width="50%" valign="top"><a href="assets/presets/adventure-comic.png"><img src="assets/showcase/adventure-comic.webp" alt="冒险分镜的地图样图" width="100%"></a><br><strong>冒险分镜</strong><br>把一个问题拆进连续画格，每格呈现一个动作或发现。</td>
<td width="50%" valign="top"><a href="assets/presets/classroom-chalk.png"><img src="assets/showcase/classroom-chalk.webp" alt="黑板粉笔的地图样图" width="100%"></a><br><strong>黑板粉笔</strong><br>深绿板面用粗粉笔画主图，适合老师边指边讲。</td>
</tr></table>

[查看手绘插画配方](references/presets.md#family-illustration)

</details>

<details>
<summary><strong>信息制图</strong>　交通导视 · 工程蓝图 · 轴测拆解 · 公共图符</summary>

<table><tr>
<td width="50%" valign="top"><a href="assets/presets/transit-map.png"><img src="assets/showcase/transit-map.webp" alt="交通导视的地图样图" width="100%"></a><br><strong>交通导视</strong><br>用线路、站点和转折组织步骤，让读者顺着路径读下去。</td>
<td width="50%" valign="top"><a href="assets/presets/blueprint.png"><img src="assets/showcase/blueprint.webp" alt="工程蓝图的地图样图" width="100%"></a><br><strong>工程蓝图</strong><br>以网格和局部详图呈现原理，逐项标注部位。</td>
</tr><tr>
<td width="50%" valign="top"><a href="assets/presets/axonometric.png"><img src="assets/showcase/axonometric.webp" alt="轴测拆解的地图样图" width="100%"></a><br><strong>轴测拆解</strong><br>用同一视角拉开多个图层，适合解释组成、装配和依赖。</td>
<td width="50%" valign="top"><a href="assets/presets/pictogram-guide.png"><img src="assets/showcase/pictogram-guide.webp" alt="公共图符的地图样图" width="100%"></a><br><strong>公共图符</strong><br>黄黑图形配短标签，方便初次来访的人扫读。</td>
</tr></table>

[查看信息制图配方](references/presets.md#family-diagram)

</details>

<details>
<summary><strong>立体手作</strong>　彩纸浮雕 · 黏土微景 · 毛毡贴绣 · 木块教具</summary>

<table><tr>
<td width="50%" valign="top"><a href="assets/presets/paper-relief.png"><img src="assets/showcase/paper-relief.webp" alt="彩纸浮雕的地图样图" width="100%"></a><br><strong>彩纸浮雕</strong><br>用剪纸的轮廓和投影分出层次，适合解释结构与组成。</td>
<td width="50%" valign="top"><a href="assets/presets/clay-diorama.png"><img src="assets/showcase/clay-diorama.webp" alt="黏土微景的地图样图" width="100%"></a><br><strong>黏土微景</strong><br>把抽象要点做成可触摸的微缩物件，适合入门科普。</td>
</tr><tr>
<td width="50%" valign="top"><a href="assets/presets/felt-applique.png"><img src="assets/showcase/felt-applique.webp" alt="毛毡贴绣的地图样图" width="100%"></a><br><strong>毛毡贴绣</strong><br>用布片、缝线和织物色差表达层次与连接。</td>
<td width="50%" valign="top"><a href="assets/presets/wooden-blocks.png"><img src="assets/showcase/wooden-blocks.webp" alt="木块教具的地图样图" width="100%"></a><br><strong>木块教具</strong><br>用可指认的木件演示组合关系，适合亲子共读。</td>
</tr></table>

[查看立体手作配方](references/presets.md#family-craft)

</details>

<details>
<summary><strong>平面印刷</strong>　瑞士编辑 · 双色孔版 · 装饰艺术 · 档案铅印</summary>

<table><tr>
<td width="50%" valign="top"><a href="assets/presets/swiss-editorial.png"><img src="assets/showcase/swiss-editorial.webp" alt="瑞士编辑的地图样图" width="100%"></a><br><strong>瑞士编辑</strong><br>用大标题、留白和朱红强调色，让关键结论优先进入视线。</td>
<td width="50%" valign="top"><a href="assets/presets/risograph.png"><img src="assets/showcase/risograph.webp" alt="双色孔版的地图样图" width="100%"></a><br><strong>双色孔版</strong><br>以两种油墨的叠印、网点与纸纹组织并列观点。</td>
</tr><tr>
<td width="50%" valign="top"><a href="assets/presets/art-deco.png"><img src="assets/showcase/art-deco.webp" alt="装饰艺术的地图样图" width="100%"></a><br><strong>装饰艺术</strong><br>几何扇形和对称边框为标题、主图和注释建立层级。</td>
<td width="50%" valign="top"><a href="assets/presets/archive-letterpress.png"><img src="assets/showcase/archive-letterpress.webp" alt="档案铅印的地图样图" width="100%"></a><br><strong>档案铅印</strong><br>木刻插图与铅印字并排，适合读人物与历史材料。</td>
</tr></table>

[查看平面印刷配方](references/presets.md#family-print)

</details>

<details>
<summary><strong>数字视觉</strong>　夜光星图 · 像素冒险 · 流体渐变 · 电子墨水</summary>

<table><tr>
<td width="50%" valign="top"><a href="assets/presets/night-atlas.png"><img src="assets/showcase/night-atlas.webp" alt="夜光星图的地图样图" width="100%"></a><br><strong>夜光星图</strong><br>用明亮节点和轨迹连接概念，适合表现关系与网络。</td>
<td width="50%" valign="top"><a href="assets/presets/pixel-quest.png"><img src="assets/showcase/pixel-quest.webp" alt="像素冒险的地图样图" width="100%"></a><br><strong>像素冒险</strong><br>将步骤变成清楚的像素场景，用物品栏容纳图例和标签。</td>
</tr><tr>
<td width="50%" valign="top"><a href="assets/presets/gradient-mesh.png"><img src="assets/showcase/gradient-mesh.webp" alt="流体渐变的地图样图" width="100%"></a><br><strong>流体渐变</strong><br>柔和色域围出信息区域，细线连接相邻概念。</td>
<td width="50%" valign="top"><a href="assets/presets/e-paper.png"><img src="assets/showcase/e-paper.webp" alt="电子墨水的地图样图" width="100%"></a><br><strong>电子墨水</strong><br>用黑白、字重和线型分层，适合手机或纸面速查。</td>
</tr></table>

[查看数字视觉配方](references/presets.md#family-digital)

</details>

<details>
<summary><strong>摄影影像</strong>　编辑静物 · 微距摄影 · 蓝晒摄影 · 摄影接触印样</summary>

<table><tr>
<td width="50%" valign="top"><a href="assets/presets/studio-flatlay.png"><img src="assets/showcase/studio-flatlay.webp" alt="编辑静物的地图样图" width="100%"></a><br><strong>编辑静物</strong><br>从正上方拍摄一组实物，用间距与标注组织清单。</td>
<td width="50%" valign="top"><a href="assets/presets/macro-lens.png"><img src="assets/showcase/macro-lens.webp" alt="微距摄影的地图样图" width="100%"></a><br><strong>微距摄影</strong><br>用局部特写和短图注揭示肉眼容易忽略的细节。</td>
</tr><tr>
<td width="50%" valign="top"><a href="assets/presets/cyanotype.png"><img src="assets/showcase/cyanotype.webp" alt="蓝晒摄影的地图样图" width="100%"></a><br><strong>蓝晒摄影</strong><br>以实物曝光留下的蓝白剪影和纹理呈现物体轮廓。</td>
<td width="50%" valign="top"><a href="assets/presets/contact-sheet.png"><img src="assets/showcase/contact-sheet.webp" alt="摄影接触印样的地图样图" width="100%"></a><br><strong>摄影接触印样</strong><br>并置一组灰阶照片，以红色选片笔点出观察对象。</td>
</tr></table>

[查看摄影影像配方](references/presets.md#family-photo)

</details>

样图均为方形。选定预设后，可以要求改变排版、配色或画幅。各款配方附有横版与竖版的重排方法。[完整风格配方与参考图库](references/presets.md)

## 在 Agent 中使用

1. 克隆仓库，或下载 ZIP 后解压并将项目文件夹命名为 `infograph-studio`。保留 `SKILL.md`、`references/`、`assets/` 的相对位置，按当前 Agent 的技能导入方式加载整个文件夹。支持直接读取项目文件的 Agent 也可以从 [SKILL.md](SKILL.md) 开始。
2. 提供主题或原文，说出希望读者看完能做什么。例如：

   > 用 infograph-studio 把这篇徒步笔记压缩成三张独立知识卡，给第一次带纸质地图出门的人看。先给我逐图提纲。

3. 确认提纲后，从样图里选风格。可以说「选自然观察手记，把橙色换成墨绿，改成 4:5，先用第一张的文案试排」。

希望一组图连起来读，可以指定「连续图组」。想比较设计，可以指定「同稿多版」。未指定张数时，Agent 会随提纲一起推荐。当前 Agent 缺少生图能力时，也可先完成文案、来源与逐图提示词，再交给能生图的 Agent。

## 本地浏览展示页

下载完整项目后，用浏览器打开根目录的 `index.html` 即可浏览。GitHub 仓库中的 [index.html](index.html) 链接打开的是页面源码。
