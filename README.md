# Infograph Studio · 交互式信息图创作

把一个主题、一篇长文或一份笔记做成一组信息图。你和 Agent 商量哪些内容要展开、哪些可以删，再确认逐图提纲。可以直接在对话中看样图，也可以到网页工作台选画风和版式。当前 Agent 调用自己的生图模型，交付 **PNG 原图、逐图文案和资料来源**。

**[看六种风格的实操](#practice)** · [浏览 24 款风格样图](https://julyanxu.github.io/infograph-studio/#gallery) · [配置设计方案](https://julyanxu.github.io/infograph-studio/#designer) · [在 Agent 中开始制作](#quick-start) · [下载技能 ZIP](https://github.com/JulyanXu/infograph-studio/archive/refs/heads/main.zip)

<a name="buffett-case"></a>

## 成品案例 ·《巴菲特的一生》

为什么每股少了 12.5 美分，反而让巴菲特决定继续买进一家纺织厂？创作者选了「人物故事」方向，把这个转折和另外三段经历画成四页 4:5 水彩手记。整组沿用「自然观察手记」预设，每页用一件具体的物品讲故事。

| 01 · 奥马哈少年的第一笔股票 | 02 · 每股差了 12.5 美分 |
| --- | --- |
| [![少年巴菲特带着口香糖上门，旁边是送报用的自行车](assets/examples/buffett/01-omaha.webp)](assets/examples/buffett/01-omaha.png) | [![巴菲特站在织机旁，读着低于约定价格的回购信](assets/examples/buffett/02-textile-mill.webp)](assets/examples/buffett/02-textile-mill.png) |
| **03 · 一盒巧克力值多少钱？** | **04 · 留给孩子的一条规矩** |
| [![巴菲特和芒格在喜诗糖果的柜台旁看店员包礼盒](assets/examples/buffett/03-sees-candies.webp)](assets/examples/buffett/03-sees-candies.png) | [![晚年巴菲特在家人照片旁伏案写信](assets/examples/buffett/04-legacy.webp)](assets/examples/buffett/04-legacy.png) |

点图可打开 1200 × 1500 原图。想核对「12.5 美分」的来历，可以在第二页文案下找到巴菲特回顾这笔交易的股东信。[逐图文案与来源](assets/examples/buffett/story.md) · [在 X 上翻阅四图](https://x.com/xujulyan/status/2128053425283969366)

<a name="quick-start"></a>

## 在 Agent 中使用

**从 SkillHub 安装。** 打开[交互式信息图创作](https://skillhub.cn/skills/user_f94ded0f/infograph-studio)，将页面上的安装提示词发给 Agent。技能标识为 `@user_f94ded0f/infograph-studio`。此版本在线加载样图和案例原图。

**离线使用。** 把项目克隆到 Agent 能读取的工作区，或下载 ZIP 解压，将文件夹命名为 `infograph-studio`。GitHub 完整版包含全部图片。

```sh
git clone https://github.com/JulyanXu/infograph-studio.git
```

支持导入技能的 Agent 可以加载整个文件夹。支持读取工作区的 Agent 也可以直接按 [SKILL.md](SKILL.md) 操作。`references/` 和 `assets/` 分别提供设计指南与固定样图，请保留目录结构。

把下面这段发给 Agent 就能试做第一组图。主题和读者都可以换成你自己的。

```text
请使用 infograph-studio 技能（工作区入口 infograph-studio/SKILL.md），
做一组《第一次带孩子读地图》的手机轮播图。
读者是家长和孩子，看完要能找到北方、看懂图例、用比例尺估算距离。
先给逐图提纲和建议张数。等我确认后，拿两三款固定样图让我选。
```

| 对话进行到哪里 | 你可以怎么说 |
| --- | --- |
| 确定内容和张数 | 「把比例尺拆成两页，多画一个孩子能跟着做的例子。」确认提纲后，Agent 再按需查资料。 |
| 选风格和画幅 | 「选木块教具，改成 4:5，先用比例尺那页的文案试排。」可单独调排版、配色或字号。 |
| 校对和返修 | 「只改第二页，把图例放到对应符号旁。」校对发现文字、数字或图形有误时，Agent 只自动重做出错的那页一次，仍有误再由你决定。 |

工作台会把你选的风格、比例和版式写成可复制的设计指令。下载项目后，双击根目录的 `index.html` 也能离线选样。当前 Agent 无法生图时，你可以切换到支持生图的 Agent，或先完成逐图文案、来源和生图提示词再交接。

<a name="practice"></a>

## 六个题目，六种做法

想试做一张？点缩略图看 PNG 原图，点图下的链接看创作需求、逐字文案、生图提示词和来源说明。可以把案例里的数字、物件或活动规则换成自己的，再交给 Agent。[在工作台浏览这些案例](https://julyanxu.github.io/infograph-studio/#practice)

| 一组数，两种典型值 | 一只杯子，两种窗光 | 30 分钟读书会 |
| --- | --- | --- |
| [![黑板粉笔图，用五个数演示平均数与中位数](assets/examples/practice/number-summary.webp)](assets/examples/practice/number-summary.png) | [![黑白摄影接触印样，同一只杯子在两种窗光下的影子](assets/examples/practice/window-light.webp)](assets/examples/practice/window-light.png) | [![交通导视图，用带时间的站点串起读书会流程](assets/examples/practice/library-route.webp)](assets/examples/practice/library-route.png) |
| **黑板粉笔** · [带学生算平均数和中位数](assets/examples/practice/number-summary.md) | **摄影接触印样** · [在窗边做一次光向对照练习](assets/examples/practice/window-light.md) | **交通导视** · [照着线路主持半小时读书会](assets/examples/practice/library-route.md) |

| 雨落在街区之后 | 带一本书来换 | 把会议结论写成行动项 |
| --- | --- | --- |
| [![彩纸浮雕图，沿街面和土壤剖面追踪雨水](assets/examples/practice/rain-garden.webp)](assets/examples/practice/rain-garden.png) | [![双色孔版海报，用图形和短句说明换书办法](assets/examples/practice/book-swap.webp)](assets/examples/practice/book-swap.png) | [![电子墨水行动卡，用四项约定把会议结论写具体](assets/examples/practice/meeting-actions.webp)](assets/examples/practice/meeting-actions.png) |
| **彩纸浮雕** · [给街坊讲清雨水花园的作用](assets/examples/practice/rain-garden.md) | **双色孔版** · [给社区换书摊制作规则海报](assets/examples/practice/book-swap.md) | **电子墨水** · [把模糊的会议结论改写成行动卡](assets/examples/practice/meeting-actions.md) |

## 按读者要做的事挑风格

24 款固定样图都在讲《读懂一张地图》。图册提供**讲故事、查信息、看结构、学步骤**四种阅读任务，也可以组合风格分类和关键词。例如想展示一个动作的变化，可以在图册选「摄影影像」和「学步骤」，再搜「胶片」，就能找到「摄影接触印样」。

[![六类二十四款预设，同一份地图文案在不同材质、构图和色调下的对照](assets/showcase/style-index.jpg)](https://julyanxu.github.io/infograph-studio/#gallery)

| 风格分类 | 四款固定预设 |
| --- | --- |
| [手绘插画](references/presets.md#family-illustration) | 自然观察手记、水墨山水、冒险分镜、黑板粉笔 |
| [信息制图](references/presets.md#family-diagram) | 交通导视、工程蓝图、轴测拆解、公共图符 |
| [立体手作](references/presets.md#family-craft) | 彩纸浮雕、黏土微景、毛毡贴绣、木块教具 |
| [平面印刷](references/presets.md#family-print) | 瑞士编辑、双色孔版、装饰艺术、档案铅印 |
| [数字视觉](references/presets.md#family-digital) | 夜光星图、像素冒险、流体渐变、电子墨水 |
| [摄影影像](references/presets.md#family-photo) | 编辑静物、微距摄影、蓝晒摄影、摄影接触印样 |

## 同一份内容，给不同读者看

给家长和孩子共读，图标和标签要贴在一起，方便边指边讲。改成手机竖屏，三个要点沿一列往下读。放上会议投影，则把三栏并排，方便观众在同一屏比较。[共读原图](assets/examples/family-portrait.png) · [手机原图](assets/examples/public-mobile.png) · [投影原图](assets/examples/meeting-wide.png)

![同一份地图文案在共读竖版、手机长图和会议宽屏下的三种排版](assets/showcase/format-comparison.jpg)

<details>
<summary>制作连续图组、独立知识卡或同稿多版</summary>

连续图组按阅读顺序推进。例如从[地图概览](assets/examples/family-portrait.png)接到[找北方](assets/examples/series-north.png)和[认图例](assets/examples/series-legend.png)，各页沿用同一套标题、颜色和符号。独立知识卡让每张单独回答一个问题，适合分开发送。同稿多版保留相同文字，用来比较不同画风或排版。

还可以复用品牌色与字体、指定参考图里要借用的部分，或只返修其中一页。[系列图、品牌与单张返修指南](references/production.md)

</details>

## 设计资料与反馈

- [读者、版式与画幅选择指南](references/design-guide.md) · [可读性与信息设计资料](references/design-research.md)
- [预设风格的选择依据](references/preset-curation.md) · [GitHub 生图与设计技能对照](references/github-skills.md)
- [提交问题或提议新风格](https://github.com/JulyanXu/infograph-studio/issues)
