# GitHub 生图与设计技能对照

给维护者与需要追溯设计选择的创作者。下表选取三个公开仓库中可以直接查看工作方法的六项技能，覆盖新图生成、参考图与局部编辑、系列信息图、视觉风格和主题。想直接创作，可从[信息图创作](../SKILL.md)或[风格图册](presets.md)开始。

## 来源和统计口径

星数取自 GitHub REST 仓库搜索接口。按唯一仓库全名查询，在同一条结果中核对 `full_name` 和 `stargazers_count`。三个响应的 HTTP 日期都是 2026-12-02 06:43:15 UTC。该指标统计整套仓库获得的关注，单项技能的安装量和使用量需要其他数据。接口链接可供复查，计数随时间更新；下节的技能文件均锁定到核读时的提交。

| 仓库 | 仓库 stars | 本次核读 |
| --- | ---: | --- |
| [JimLiu/baoyu-skills](https://github.com/JimLiu/baoyu-skills) | [28,143](https://api.github.com/search/repositories?q=repo%3AJimLiu%2Fbaoyu-skills&per_page=1) | 生图、单幅信息图、系列图卡 |
| [anthropics/skills](https://github.com/anthropics/skills) | [203,364](https://api.github.com/search/repositories?q=repo%3Aanthropics%2Fskills&per_page=1) | 静态画面风格、跨页主题 |
| [openai/skills](https://github.com/openai/skills) | [29,271](https://api.github.com/search/repositories?q=repo%3Aopenai%2Fskills&per_page=1) | 生成、参考与编辑 |

## 六项技能，各解决哪个问题

| 技能 | 上游具体做法 | 在本项目中的取舍 |
| --- | --- | --- |
| **imagegen** | 先辨明是生成新图还是编辑原图；给每张输入图标明用途，列出编辑中须保留的内容，并逐项验收。 | “参考这个颜色画新图”和“修改这张图的右下角”应得到不同指令。后者需要编辑底图、目标位置、改后结果和保留项。现有逐字文案与图表校对可直接用于验收。[技能原文](https://github.com/openai/skills/blob/49f948faa9258a0c61caceaf225e179651397431/skills/.system/imagegen/SKILL.md) |
| **baoyu-image-gen** | 后端对参考图和尺寸的支持不同。要求保留同一主体时，将人物、物体的识别特征写清楚。 | 沿用本项目运行时能力探测。若只拿到参考图的文字描述，明确写入交接稿；需要精确修改原件时须把原图交给有编辑能力的宿主。供应商配置、密钥和批处理脚本留给宿主。[技能原文](https://github.com/JimLiu/baoyu-skills/blob/bf1ff076e25f8da4a339eb1c8cf03361fea5ea4c/skills/baoyu-image-gen/SKILL.md) |
| **baoyu-infographic** | 根据信息结构推荐版式，再选画风；参考图可分别提供构图、主体、色彩或笔触依据。 | 本项目已有八种信息版式、二十四张风格样图和按场景选方案的入口。复用现有选择；有多张参考时，逐张标出采用哪种特征，例如 A 给构图、B 给用色。[技能原文](https://github.com/JimLiu/baoyu-skills/blob/bf1ff076e25f8da4a339eb1c8cf03361fea5ea4c/skills/baoyu-infographic/SKILL.md) |
| **baoyu-xhs-images** | 先生成首卡，后续各卡引用同一张首卡。用户给的风格图与系列内部定稿图承担不同作用。 | 连续图组选择一张已认可、足以代表内页的样张，各页共同引用它。封面与内页差异大时，可以选一张内页。每页仍使用本页文案和版式；延续的只需是已经约定的视觉特征。[技能原文](https://github.com/JimLiu/baoyu-skills/blob/bf1ff076e25f8da4a339eb1c8cf03361fea5ea4c/skills/baoyu-xhs-images/SKILL.md) · [参考图说明](https://github.com/JimLiu/baoyu-skills/blob/bf1ff076e25f8da4a339eb1c8cf03361fea5ea4c/skills/baoyu-xhs-images/references/reference-images.md) |
| **canvas-design** | 从空间、形体、材质、节奏和字形等可见决定表达设计理念，再检查成图的细节。 | 对“克制”“手作感”等开放要求，用两三条肉眼可辨的描述来试排。例如“细纸纹只铺在留白处，标签四周留净，焦点用一处深色”。原有风格配方已提供起点，信息图仍须完整表达定稿和数据。[技能原文](https://github.com/anthropics/skills/blob/6e83444ffacecd38b93d1be8381967de84a427f6/skills/canvas-design/SKILL.md) |
| **theme-factory** | 以一套色板和标题、正文字体搭配形成主题；用固定样张展示，再应用到多页作品。具体主题文件说明颜色用途和字体分工。 | 本项目已有样图、调色与中文易读指引。品牌或系列需求可以将背景、正文、强调色、标题与正文的字形规则写成一段，重复用于每张图。实际字形、数字和小字对比仍以成图为准。[技能原文](https://github.com/anthropics/skills/blob/6e83444ffacecd38b93d1be8381967de84a427f6/skills/theme-factory/SKILL.md) · [主题文件示例](https://github.com/anthropics/skills/blob/6e83444ffacecd38b93d1be8381967de84a427f6/skills/theme-factory/themes/forest-canopy.md) |

## 一个可检查的创作例子

创作者要做三页室内香草种植卡，提供一张陶盆照片和一张品牌包装照片，最后要求修正第二页的字。

1. **两张参考各用一处。** 陶盆图提供器型与釉面，包装图提供底色与强调色。把实际文件和各自的用途交给支持图片输入的模型。正文使用本次定稿，包装上的商品文字留在参考照片里。
2. **用一页固定全组视觉。** 第一页是以照片为主的封面，第二页有正文与步骤，因而用通过校对的第二页作为内页样张。为后续页写明共同的色彩角色、标题字重与标签样式，再单列该页的主体、短句与阅读顺序。
3. **一次改字也有明确验收。** 在第二页底图上，把右下角“罗勤”改为“罗勒”。检查新字、陶盆形状、其他步骤和图文对应关系。若修正时换用了文本重建，应告知创作者，并让其对照原件查看实际差异。

其中的植物题材、示例文案、内页选择和验收方法是本项目的应用示例。日常创作继续使用[读者、版式与画幅指南](design-guide.md)判断信息关系和可读性。
