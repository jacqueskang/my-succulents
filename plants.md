# 多肉植物资料库

> 本文由 `node scripts/sync-plants-markdown.js` 从 `plants.json` 生成，供 Notebook 检索与问答使用；pre-commit hook 会自动重建并暂存本文。

## 数据概览

- 植物总数：138
- Confirmed：133
- Guessed：3
- Unknown：2
- 阳台需防雨/遮蔽（最低耐温 ≤ -5°C）：13
- 冬季需入室（最低耐温 > -5°C）：125
- 有实拍：138
- 无实拍：0
- 在养：130
- 已故：8

## 字段说明

- `minTemp`：最低耐受温度；`maxTemp`：最高耐受温度。数值仅在有来源明确支持时填写。
- `family`：科；`genus`：属。未核实前为 `null`。
- `nativeRange`：原生分布区；仅记录有明确来源支持的原生范围，未确认时为 `null`。GBIF 观察记录地点不直接等同于原生分布。
- `winterWaterStop`：冬季休眠期间是否需要彻底断水；`true` = 是，`false` = 不要求彻底断水，`null` = 未核实。
- `rainHardy`：巴黎冬季露天淋雨耐受；`true` = 极耐寒且耐冬雨可露养，`false` = 需防雨或入室。
- `season`：生长季型；`winter` = 冬型种，`summer` = 夏型种，`spring-autumn` = 春秋型。
- `light`：光照需求；`full-sun` = 全日照，`bright-direct` = 柔和直射，`bright-indirect` = 明亮散射光。
- `rarity`：稀有度评分，范围 `1`–`5`（`5` = 最稀有），`null` = 尚未鉴定或未评级。
- `careTip`：简短的植物养护建议；`null` = 尚未补充或核实。
- 温度仅在有明确可靠来源时填写；`null` 表示本次核验未找到足够证据。
  - 巴黎冬季估算只根据 `minTemp`：`minTemp ≤ -5°C` 标记为阳台需防雨/遮蔽，较高温度标记为冬季需入室；该估算不判断露天淋雨耐受。缺少 `minTemp` 时标为待评估。
- 实拍照片保留照片日期和本地路径；参考图片保留原始 URL。温度为摄氏度。

## Plant #1

- 学名：`Delosperma cooperi`
- 中文名：露子花 / 紫花日中花
- 科（family）：Aizoaceae
- 属（genus）：Delosperma
- 原生分布区（nativeRange）：南非、莱索托
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：1/5
- 最低耐受温度（minTemp）：-15°C
- 最高耐受温度（maxTemp）：38°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：是（可露养耐雨）
- 生长季型（season）：夏型种
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照（每日6–8小时直射光），使用疏松砂质或碎石高排水介质；耐旱耐热（38°C+），但极怕低温潮湿积水，冬季露养不需浇水且须防涝，盆栽防雨极少给水（仅叶片明显发皱时少量补水），生长期干透浇透、少施肥。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`shelter` — 阳台需防雨/遮蔽
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/1.jpg`
- 参考图片：
  - `https://static.inaturalist.org/photos/585366703/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/628536207/large.jpg`

## Plant #2

- 学名：`Sedum palmeri`
- 中文名：薄化妆
- 科（family）：Crassulaceae
- 属（genus）：Sedum
- 原生分布区（nativeRange）：墨西哥
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：1/5
- 最低耐受温度（minTemp）：-15°C
- 最高耐受温度（maxTemp）：38°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：是（可露养耐雨）
- 生长季型（season）：夏型种
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照至半阴（每日至少6小时直射光可促成红粉冬色），高颗粒排水介质；耐寒耐热，冬季露养忌冻土积水，盆栽防雨极少给水，生长期干透浇透、少施肥。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`shelter` — 阳台需防雨/遮蔽
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/2.jpg`
- 参考图片：
  - `https://static.inaturalist.org/photos/64317787/large.jpeg`
  - `https://static.inaturalist.org/photos/14614332/large.jpeg`

## Plant #3

- 学名：`Crassula perforata`
- 中文名：星乙女 / 钱串景天
- 科（family）：Crassulaceae
- 属（genus）：Crassula
- 原生分布区（nativeRange）：南非
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照至明亮半阴（每日约6小时光照保持紧凑并出粉红叶缘），夏季避正午暴晒；用疏松颗粒土，生长期干透浇透，冬季半休眠大幅减水、停肥防烂根。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - [NC State Extension - Crassula perforata](https://plants.ces.ncsu.edu/plants/crassula-perforata/) — Not frost-tolerant; bring indoors before temperatures drop to 32°F (0°C).
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/3.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/65665967/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/54202680/large.jpeg`

## Plant #4

- 学名：`Sedum stahlii`
- 中文名：珊瑚珠
- 科（family）：Crassulaceae
- 属（genus）：Sedum
- 原生分布区（nativeRange）：墨西哥
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照（室内放南窗防徒长），疏松贫瘠颗粒土；不耐霜冻，冬季入室并大幅减水（严禁冷湿积水），叶易脱落可叶插繁殖。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/4.jpg`
- 参考图片：
  - 无

## Plant #5

- 学名：`Crassula ovata 'Obliqua'`
- 中文名：斜叶玉树 / 斜叶花月
- 科（family）：Crassulaceae
- 属（genus）：Crassula
- 原生分布区（nativeRange）：南非、莫桑比克
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：1/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照至半阴（每日4–6小时直射光可出红边），疏松颗粒多肉土；0°C 前入室放明亮窗台，冬季大幅减水、停肥，忌低温潮湿烂根。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/5.jpg`
- 参考图片：
  - 无

## Plant #6

- 学名：`Sedum commixtum`
- 中文名：杂景天
- 科（family）：Crassulaceae
- 属（genus）：Sedum
- 原生分布区（nativeRange）：墨西哥
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：3/5
- 最低耐受温度（minTemp）：-2°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照至半阴（强光下呈蓝粉并带粉紫红叶尖），夏季避正午烈日；高颗粒透水土（50%+颗粒），-2°C 前入室放明亮处，冬季每月仅少许给水、严禁冷湿积水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：已故
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/6.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/126667757/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/126667673/large.jpg`

## Plant #7

- 学名：`Sedum lucidum obesum`
- 中文名：肥叶景天 / 胖叶景天
- 科（family）：Crassulaceae
- 属（genus）：Sedum
- 原生分布区（nativeRange）：墨西哥
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照至半阴（强光可使油亮肥叶泛红褐），高颗粒排水介质；0°C 前入室放南窗防徒长，冬季大幅减水、忌向叶心及冷湿介质淋水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/7.jpg`
- 参考图片：
  - `https://static.inaturalist.org/photos/109281686/large.jpeg`
  - `https://static.inaturalist.org/photos/29061208/large.jpg`

## Plant #8

- 学名：`Haworthiopsis attenuata`
- 中文名：条纹十二卷
- 科（family）：Asphodelaceae
- 属（genus）：Haworthiopsis
- 原生分布区（nativeRange）：南非
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：1/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：散射光
- 养护建议（careTip）：明亮散射光（耐半阴，忌夏季强光直晒），疏松高颗粒多肉土；冬季入室保暖（宜>5–10°C），生长期干透浇透，冬季 3–6 周少水一次、停肥防烂根。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/8.jpg`
- 参考图片：
  - 无

## Plant #9

- 学名：`Kalanchoe daigremontiana`
- 中文名：落地生根 / 宽叶不死鸟
- 科（family）：Crassulaceae
- 属（genus）：Kalanchoe
- 原生分布区（nativeRange）：马达加斯加
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：1/5
- 最低耐受温度（minTemp）：5°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：夏型种
- 光照需求（light）：柔和直射
- 养护建议（careTip）：明亮光照带直射光（南/东/西窗），疏松排水土；不耐寒（宜≥10°C，最低 5°C），冬季 3–5 周干透再少水、停肥防黑腐；全株含强心苷对猫狗及人有毒。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/9.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/117767170/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/32866619/large.jpg`

## Plant #10

- 学名：`Echeveria albicans`
- 中文名：白月影
- 科（family）：Crassulaceae
- 属（genus）：Echeveria
- 原生分布区（nativeRange）：墨西哥
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：-2°C
- 最高耐受温度（maxTemp）：30°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照（室内放南窗防徒长），夏季高温遮阴通风；用高颗粒土，冬季 3–6 周待底叶微皱再浇并及时排空积水、严禁叶心积水、停肥。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：已故
- 我的实拍：
  - 日期：`2022-08`；文件：`photos/10.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/9087424/large.jpeg`
  - `https://static.inaturalist.org/photos/14385495/large.jpeg`

## Plant #11

- 学名：`Pachyphytum ‘Chiseled Stone’`
- 中文名：千代田之松
- 科（family）：Crassulaceae
- 属（genus）：Pachyphytum
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：-2°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照至明亮光照（室内放南/西窗防徒长），高颗粒排水土；干透再浇且勿淋叶心（易伤白粉），冬季入室约 3–4 周待底叶微皱少许给水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-08`；文件：`photos/11.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/2947013/large.JPG`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/19606749/large.jpeg`

## Plant #12

- 学名：`Echeveria multicaulis`
- 中文名：多茎莲 / 铜壶
- 科（family）：Crassulaceae
- 属（genus）：Echeveria
- 原生分布区（nativeRange）：墨西哥
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：明亮光照（室内放南窗防徒长），疏松多肉颗粒土；0°C 前入室，冬季每 4–6 周少水一次、排空积水并停肥，忌冷湿烂根。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：已故
- 我的实拍：
  - 日期：`2022-08`；文件：`photos/12.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/91653816/large.jpg`
  - `https://static.inaturalist.org/photos/185852891/large.jpeg`

## Plant #13

- 学名：`Echeveria runyonii 'Topsy Turvy'`
- 中文名：特玉莲
- 科（family）：Crassulaceae
- 属（genus）：Echeveria
- 原生分布区（nativeRange）：墨西哥
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：-2°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照（室内放南窗防徒长），高颗粒透水土；冬季入室每月最多少水一次（低温环境保持干土），严禁水留在匙状叶心引发黑腐。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/13.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/170377081/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/471831942/large.jpeg`

## Plant #14

- 学名：`Schlumbergera truncata`
- 中文名：蟹爪兰
- 科（family）：Cactaceae
- 属（genus）：Schlumbergera
- 原生分布区（nativeRange）：巴西
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：1/5
- 最低耐受温度（minTemp）：10°C
- 最高耐受温度（maxTemp）：29°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：散射光
- 养护建议（careTip）：明亮散射光（忌夏季强光暴晒），疏松透气腐殖颗粒土；秋冬孕蕾开花期保持介质微润防掉蕾（不可断水），花后短暂控水休整，忌低温冷风。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/14.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/257014573/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/287978242/large.jpg`

## Plant #15

- 学名：`Cotyledon tomentosa`
- 中文名：熊童子
- 科（family）：Crassulaceae
- 属（genus）：Cotyledon
- 原生分布区（nativeRange）：南非
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：冬型种
- 光照需求（light）：柔和直射
- 养护建议（careTip）：冬型种（秋冬春生长、盛夏休眠期严格控水通风防闷烂），明亮光照带柔和直射光，高颗粒透水土；冬季入室放南/东窗，3–4 周待叶片微皱再少水，切忌水滴留叶面防黑斑。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/15.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/70322569/large.jpeg`
  - `https://static.inaturalist.org/photos/110757371/large.jpeg`

## Plant #16

- 学名：`Curio rowleyanus`
- 中文名：佛珠 / 情人泪
- 科（family）：Asteraceae
- 属（genus）：Curio
- 原生分布区（nativeRange）：南非
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：1/5
- 最低耐受温度（minTemp）：5°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：散射光
- 养护建议（careTip）：明亮散射光或柔和日照（南/东/西窗，忌强光直晒和冷风直吹），疏松透气土；生长期干透浇透，冬季 3–4 周待土全干后少水、停肥防烂根。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/16.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/16031262/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/52054758/large.jpg`

## Plant #17

- 学名：`Curio repens`
- 中文名：蓝松 / 蓝粉笔
- 科（family）：Asteraceae
- 属（genus）：Curio
- 原生分布区（nativeRange）：南非
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：1/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照或强明亮光（保持标志性蓝白粉霜），高颗粒透水土；0°C 前入室，冬季每月少水一次、干透再浇且停肥，忌冷湿积水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/17.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/54147787/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/61383525/large.jpeg`

## Plant #18

- 学名：`Aeonium haworthii 'Kiwi'`
- 中文名：夕映（法师）
- 科（family）：Crassulaceae
- 属（genus）：Aeonium
- 原生分布区（nativeRange）：西班牙
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：1/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：30°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：冬型种
- 光照需求（light）：全日照
- 养护建议（careTip）：冬型种（秋冬春生长、盛夏半休眠），全日照至半阴（夏季避高温暴晒）；冬季放明亮窗台，表土干约 3cm 即浇透（若环境阴冷再控水）。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-08`；文件：`photos/18.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/67202481/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/3958320/large.JPG`

## Plant #19

- 学名：`Crassula schimperi ssp. phyturus`
- 中文名：鱼尾青锁龙
- 科（family）：Crassulaceae
- 属（genus）：Crassula
- 原生分布区（nativeRange）：非洲、阿拉伯半岛、南亚
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：3/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：29°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：柔和直射
- 养护建议（careTip）：明亮散射光或柔和晨光（避夏季午后烈日），高颗粒多肉土；冬季入室保暖，待介质完全干透后再极少给水、停肥防烂根。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/19.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/245808950/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/223549258/large.jpeg`

## Plant #20

- 学名：`Sedum treleasei`
- 中文名：天使之泪
- 科（family）：Crassulaceae
- 属（genus）：Sedum
- 原生分布区（nativeRange）：墨西哥
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：-2°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照（室内放南窗防徒长），高颗粒排水土；-2°C 前入室，冬季每 4–6 周或待底叶微皱再少水，严禁冷湿积水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/20.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/582261/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/582262/large.jpg`

## Plant #21

- 学名：`Crassula brevifolia`
- 中文名：短叶青锁龙
- 科（family）：Crassulaceae
- 属（genus）：Crassula
- 原生分布区（nativeRange）：南非、纳米比亚
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：3/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：冬型种
- 光照需求（light）：柔和直射
- 养护建议（careTip）：冬型种（秋冬春生长、盛夏休眠期控水防闷烂），明亮光照（防徒长），高颗粒多肉土；冬季入室保暖（宜 ≥4–7°C），3–4 周待土完全干透再少水、停肥防烂根。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-08`；文件：`photos/21.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/15574094/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/15208994/large.jpg`

## Plant #22

- 学名：`Sedeveria 'Letizia'`
- 中文名：蒂亚
- 科（family）：Crassulaceae
- 属（genus）：Sedeveria
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：-2°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照（凉爽强光下叶缘至全株变火红），高颗粒透水土；-2°C 前入室放南/西窗，冬季 3–4 周少水一次、忌冷湿积水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：已故
- 我的实拍：
  - 日期：`2022-08`；文件：`photos/22.jpg`
- 参考图片：
  - `https://static.inaturalist.org/photos/689770704/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/487524720/large.jpeg`

## Plant #23

- 学名：`Crassula perforata 'Conjuncta'`
- 中文名：南十字星 / 博星
- 科（family）：Crassulaceae
- 属（genus）：Crassula
- 原生分布区（nativeRange）：南非
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：明亮至全日照（4–6 小时光照维持紧凑叠叶和红边），高颗粒排水土；5°C 前入室，冬季 3–4 周干透再少水、忌冷湿积水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-08`；文件：`photos/23.jpg`
- 参考图片：
  - 无

## Plant #24

- 学名：`Cotyledon pendens`
- 中文名：悬垂银波锦 / 吊钟银波锦
- 科（family）：Crassulaceae
- 属（genus）：Cotyledon
- 原生分布区（nativeRange）：南非
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：3/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：柔和直射
- 养护建议（careTip）：吊盆垂挂养护，明亮直射光（4–6 小时保留白粉和红边），高颗粒排水土；冬季入室减水，待厚叶微皱再浇、忌托盘积水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-08`；文件：`photos/24.jpg`
- 参考图片：
  - `https://static.inaturalist.org/photos/29648528/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/193507825/large.jpeg`

## Plant #25

- 学名：`Pachyphytum oviferum`
- 中文名：星美人 / 桃美人
- 科（family）：Crassulaceae
- 属（genus）：Pachyphytum
- 原生分布区（nativeRange）：墨西哥
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照或南/西窗强光（50%+颗粒土），浇水只浇土面切勿淋叶面或擦碰白粉；冬季入室极少给水（低温处保持近乎干燥）。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/25.jpg`
- 参考图片：
  - `https://static.inaturalist.org/photos/5349903/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/70017431/large.jpeg`

## Plant #26

- 学名：`Haworthia cymbiformis`
- 中文名：宝草
- 科（family）：Asphodelaceae
- 属（genus）：Haworthia
- 原生分布区（nativeRange）：南非
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：1/5
- 最低耐受温度（minTemp）：-2°C
- 最高耐受温度（maxTemp）：29°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：散射光
- 养护建议（careTip）：明亮散射光（东/西窗，忌强光直晒），高颗粒排水土；巴黎阳台避雨处实测可耐短时 -2°C，仍建议防雨/入室过冬，约每月少水一次（低温处近断水）、忌叶心及托盘积水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/26.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/110776235/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/15094490/large.jpg`

## Plant #27

- 学名：`Euphorbia trigona`
- 中文名：彩云阁
- 科（family）：Euphorbiaceae
- 属（genus）：Euphorbia
- 原生分布区（nativeRange）：安哥拉、刚果（布）、刚果（金）、加蓬、马拉维
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：1/5
- 最低耐受温度（minTemp）：10°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：是
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：夏型种
- 光照需求（light）：柔和直射
- 养护建议（careTip）：明亮直射光（南/西窗每日约 6 小时），疏松仙人掌颗粒土；10°C 前入室，冷凉房冬季休眠彻底断水防烂根、停肥；白色乳汁有毒刺激皮肤眼睛，修剪需戴手套。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/27.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/124102325/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/57631588/large.jpg`

## Plant #28

- 学名：`Crassula arborescens ssp. 'Blue Bird'`
- 中文名：蓝鸟玉树 / 波叶银杏木
- 科（family）：Crassulaceae
- 属（genus）：Crassula
- 原生分布区（nativeRange）：南非
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：柔和直射
- 养护建议（careTip）：明亮直射光维持蓝灰白粉和紧凑株型，高颗粒透水土；冬季入室大幅减水（低温下约每月一次），冷凉冬季条件成熟时冬末春初可开星形白粉小花。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/28.jpg`
- 参考图片：
  - 无

## Plant #29

- 学名：`Crassula tetragona`
- 中文名：方茎青锁龙 / 迷你松
- 科（family）：Crassulaceae
- 属（genus）：Crassula
- 原生分布区（nativeRange）：南非
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：1/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照至明亮光，高颗粒排水土；0°C 前入室，暖气房 3–4 周少水一次，冷凉室可近乎断水，忌托盘积水烂根。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/29.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/19228835/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/76630418/large.jpg`

## Plant #30

- 学名：`Crassula muscosa 'Polpodacea'`
- 中文名：若绿
- 科（family）：Crassulaceae
- 属（genus）：Crassula
- 原生分布区（nativeRange）：南非、纳米比亚
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：1/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：柔和直射
- 养护建议（careTip）：明亮直射光（南/西窗防徒长），高颗粒排水土；冬季入室（理想 10–15°C），约每月干透后少水一次、停肥，严禁冷湿积水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/30.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/154717643/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/29611351/large.jpeg`

## Plant #31

- 学名：`Sedum rubrotinctum`
- 中文名：虹之玉
- 科（family）：Crassulaceae
- 属（genus）：Sedum
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：1/5
- 最低耐受温度（minTemp）：-2°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照（每日4–6小时直射光与凉爽温差可使叶尖变红），50%+颗粒透水土；冬季入室每月最多一次（或待果冻叶微皱再少水）、停肥。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/31.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/65367010/large.jpg`
  - `https://static.inaturalist.org/photos/130960018/large.jpg`

## Plant #32

- 学名：`Crassula rupestris`
- 中文名：爱星 / 岩青锁龙
- 科（family）：Crassulaceae
- 属（genus）：Crassula
- 原生分布区（nativeRange）：南非、纳米比亚
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：-2°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照或南/西窗强光（4–6小时保持紧凑叶缘染色），高颗粒透水土；-2°C前入室，冬季 3–4 周干透少水、停肥防烂根。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/32.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/67069055/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/42416562/large.jpeg`

## Plant #33

- 学名：`Crassula socialis`
- 中文名：群生青锁龙 / 姬星青锁龙
- 科（family）：Crassulaceae
- 属（genus）：Crassula
- 原生分布区（nativeRange）：南非
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：3/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：散射光
- 养护建议（careTip）：明亮散射光或半阴（避夏季午后烈日），高颗粒多肉土；冬季入室，3–4 周干透再少水、忌托盘积水与施肥。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：已故
- 我的实拍：
  - 日期：`2022-08`；文件：`photos/33.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/355458399/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/740151138/large.jpg`

## Plant #34

- 学名：`Echeveria prolifica`
- 中文名：子持白莲
- 科（family）：Crassulaceae
- 属（genus）：Echeveria
- 原生分布区（nativeRange）：墨西哥
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：-2°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照（室内放南窗防徒长），高颗粒排水土；-2°C前入室，冬季 2–3 周干透再浇且切勿淋入紧密莲座叶心、停肥。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-08`；文件：`photos/34.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/4138717/large.JPG`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/256155895/large.jpg`

## Plant #35

- 学名：`Crassula ovata 'Hummel's Sunset'`
- 中文名：黄金花月 / 落日之雁
- 科（family）：Crassulaceae
- 属（genus）：Crassula
- 原生分布区（nativeRange）：南非、莫桑比克
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：强直射光维持金黄与红边（弱光易返绿），高颗粒透水土；0°C前入室放南窗，冬季 4–6 周干透少水、停肥防烂根。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/35.jpg`
- 参考图片：
  - 无

## Plant #36

- 学名：`Peperomia ferreyrae`
- 中文名：开心豆椒草 / 塔椒草
- 科（family）：Piperaceae
- 属（genus）：Peperomia
- 原生分布区（nativeRange）：秘鲁
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：10°C
- 最高耐受温度（maxTemp）：28°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：散射光
- 养护建议（careTip）：明亮散射光（东/西窗，忌强光直晒与冷风直吹），疏松排水土；不耐寒（≥10°C），冬季 3–4 周待土全干再少水、停肥。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：已故
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/36.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/46815058/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/184304819/large.jpeg`

## Plant #37

- 学名：`Haworthiopsis attenuata`
- 中文名：条纹十二卷
- 科（family）：Asphodelaceae
- 属（genus）：Haworthiopsis
- 原生分布区（nativeRange）：南非
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：1/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：散射光
- 养护建议（careTip）：明亮散射光（东/西窗，忌烈日直晒），高颗粒多肉土；冬季入室（宜≥5–10°C），3–5 周待土全干再少水、忌叶心积水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/37.jpg`
- 参考图片：
  - `https://static.inaturalist.org/photos/106908149/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/367450770/large.jpeg`

## Plant #38

- 学名：`Gasteria 'Little Warty' (or Gasteria bicolor)`
- 中文名：卧牛（小疣卧牛 / 恐龙掌）
- 科（family）：Asphodelaceae
- 属（genus）：Gasteria
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：散射光
- 养护建议（careTip）：明亮散射光或柔和晨光（忌强光灼伤），高颗粒多肉土；冬季入室（宜 10–15°C），约每月干透少水一次、忌叶心积水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-10`；文件：`photos/38.jpg`
- 参考图片：
  - `https://static.inaturalist.org/photos/70651845/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/15565091/large.jpg`

## Plant #39

- 学名：`Portulacaria afra`
- 中文名：金枝玉叶
- 科（family）：Didiereaceae
- 属（genus）：Portulacaria
- 原生分布区（nativeRange）：南非、斯威士兰、莫桑比克、肯尼亚
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：1/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：夏型种
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照至明亮光（室内放南/西窗），高颗粒排水土；4°C前入室，冬季约每月少水一次防干瘪、停肥，耐修剪造型。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-11`；文件：`photos/39.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/15505436/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/15505439/large.jpg`

## Plant #40

- 学名：`Crassula 'Springtime'`
- 中文名：春之梦 / 春之奇迹
- 科（family）：Crassulaceae
- 属（genus）：Crassula
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：3/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：柔和直射
- 养护建议（careTip）：明亮光照（南/东窗助冬末春初开粉花），高颗粒排水土；入室保暖（宜 ≥5–10°C），冬季 3–4 周待厚叶微皱再少水、停肥。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-11`；文件：`photos/40.jpg`
- 参考图片：
  - `https://static.inaturalist.org/photos/370236399/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/373740112/large.jpg`

## Plant #41

- 学名：`x Gasteraloe 'Flow'`
- 中文名：鲨鱼掌芦荟（流光）
- 科（family）：Asphodelaceae
- 属（genus）：Gasteraloe
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：散射光
- 养护建议（careTip）：明亮散射光或柔和晨光（较耐半阴，忌烈日晒伤），高颗粒土；冬季入室（宜 ≥10°C），约每月待土全干少水一次、忌高湿闷热。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-10`；文件：`photos/41.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/107833764/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/169992279/large.jpeg`

## Plant #42

- 学名：`Echeveria 'Perle von Nürnberg'`
- 中文名：紫珍珠（纽伦堡珍珠）
- 科（family）：Crassulaceae
- 属（genus）：Echeveria
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：1/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：强直射光（南/西窗防徒长褪色），高颗粒透水土；0°C前入室，冬季 4–6 周干透再浇且严禁水留叶心。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-10`；文件：`photos/42.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/171228956/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/171228957/large.jpg`

## Plant #43

- 学名：`Portulacaria afra 'Variegata'`
- 中文名：雅乐之舞
- 科（family）：Didiereaceae
- 属（genus）：Portulacaria
- 原生分布区（nativeRange）：南非、斯威士兰、莫桑比克、肯尼亚
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：5°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：夏型种
- 光照需求（light）：柔和直射
- 养护建议（careTip）：比普通金枝玉叶更需强明亮光维持奶白斑锦（但避盛夏烈日灼伤锦斑），高颗粒土；5°C前入室，冬季数周少许给水、避暖气直吹。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-10`；文件：`photos/43.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/45742410/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/705822818/large.jpg`

## Plant #44

- 学名：`Peperomia axillaris (or Peperomia dolabriformis)`
- 中文名：斧叶椒草
- 科（family）：Piperaceae
- 属（genus）：Peperomia
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：10°C
- 最高耐受温度（maxTemp）：30°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：散射光
- 养护建议（careTip）：明亮散射光（透光窗叶喜光但忌正午烈日灼伤），高颗粒排水土；10°C以上室内养护，冬季约每月干透少水一次、停肥防烂根。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-11`；文件：`photos/44.jpg`
- 参考图片：
  - `https://static.inaturalist.org/photos/198014917/large.jpg`
  - `https://static.inaturalist.org/photos/100921380/large.jpg`

## Plant #45

- 学名：`Haworthiopsis limifolia`
- 中文名：琉璃殿
- 科（family）：Asphodelaceae
- 属（genus）：Haworthiopsis
- 原生分布区（nativeRange）：南非、斯威士兰、莫桑比克
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：30°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：散射光
- 养护建议（careTip）：明亮散射光或晨光（东/西窗），高颗粒多肉土；冬季入室（宜 ≥5–10°C），约每月少水一次、忌叶心及盆底积水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/45.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/114724058/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/190019569/large.jpg`

## Plant #46

- 学名：`Echeveria pulidonis`
- 中文名：花月夜
- 科（family）：Crassulaceae
- 属（genus）：Echeveria
- 原生分布区（nativeRange）：墨西哥
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：-4°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照至明亮光（夏季热浪适当遮阴通风），高颗粒排水土；虽短时耐微霜但宜入室过冬，冬季 3–4 周少水一次、停肥。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/46.jpg`
- 参考图片：
  - `https://static.inaturalist.org/photos/163034163/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/32925269/large.jpg`

## Plant #47

- 学名：`Dracaena angolensis (syn. Sansevieria cylindrica)`
- 中文名：棒叶虎尾兰
- 科（family）：Asparagaceae
- 属（genus）：Dracaena
- 原生分布区（nativeRange）：安哥拉、刚果（金）、赞比亚、津巴布韦
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：1/5
- 最低耐受温度（minTemp）：10°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：夏型种
- 光照需求（light）：散射光
- 养护建议（careTip）：耐阴也喜明亮散射光，高颗粒透气土；极怕冷湿（宜 ≥13–15°C，最低 10°C），冬季 4–8 周待盆土全干后极少给水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-10`；文件：`photos/47.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/70512537/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/164919447/large.jpg`

## Plant #48

- 学名：`Sinocrassula yunnanensis`
- 中文名：四马路 / 云南石莲
- 科（family）：Crassulaceae
- 属（genus）：Sinocrassula
- 原生分布区（nativeRange）：中国
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：3/5
- 最低耐受温度（minTemp）：-5°C
- 最高耐受温度（maxTemp）：30°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照至半阴（夏季 >30°C 遮阴防晒），高颗粒排水土；冬季入室防冻雨，严控浇水或低温休眠近断水、忌簇心积水；单芽开花后母芽会枯萎但侧芽延续。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`shelter` — 阳台需防雨/遮蔽
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：已故
- 我的实拍：
  - 日期：`2022-11`；文件：`photos/48.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/113363428/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/182153182/large.jpg`

## Plant #49

- 学名：`Kalanchoe humilis`
- 中文名：虎纹伽蓝菜 / 沙漠惊奇
- 科（family）：Crassulaceae
- 属（genus）：Kalanchoe
- 原生分布区（nativeRange）：马拉维、莫桑比克、坦桑尼亚
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：5°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：夏型种
- 光照需求（light）：柔和直射
- 养护建议（careTip）：明亮直射光（南窗维持紫红虎纹斑），高颗粒透水土；10°C前入室，冬季半休眠约每月干透少水一次、停肥防烂根。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-11`；文件：`photos/49.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/63891360/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/437821484/large.jpeg`

## Plant #50

- 学名：`Crassula ovata 'Gollum'`
- 中文名：吸财树 / 筒叶花月
- 科（family）：Crassulaceae
- 属（genus）：Crassula
- 原生分布区（nativeRange）：南非、莫桑比克
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：1/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照至明亮光（南/东窗维持吸盘红尖），高颗粒排水土；入室保暖（宜 ≥10°C，最低 0°C），冬季 4–6 周待土全干且叶微皱再少水、停肥。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/50.jpg`
- 参考图片：
  - 无

## Plant #51

- 学名：`Graptopetalum paraguayense`
- 中文名：胧月
- 科（family）：Crassulaceae
- 属（genus）：Graptopetalum
- 原生分布区（nativeRange）：墨西哥
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：1/5
- 最低耐受温度（minTemp）：-8°C
- 最高耐受温度（maxTemp）：38°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照至明亮光（南/西窗防徒长，勿擦拭叶面粉霜），高颗粒排水土；较耐寒但盆栽忌冻雨积水，冬季 3–4 周干透少水、停肥。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`shelter` — 阳台需防雨/遮蔽
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/51.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/118138316/large.jpg`
  - `https://static.inaturalist.org/photos/43383441/large.jpg`

## Plant #52

- 学名：`Crassula arborescens subsp. undulatifolia`
- 中文名：波叶玉树 / 蓝鸟玉树
- 科（family）：Crassulaceae
- 属（genus）：Crassula
- 原生分布区（nativeRange）：南非
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：明亮直射光维持蓝灰白粉与波浪叶型，高颗粒透水土；0°C 前入室，冬季约每月干透少水一次，冷凉冬春可开星形白粉小花。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/52.jpg`
- 参考图片：
  - 无

## Plant #53

- 学名：`x Graptoveria 'Pink Ruby'`
- 中文名：红宝石 / 粉红宝石
- 科（family）：Crassulaceae
- 属（genus）：Graptoveria
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：-2°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照或南/西窗强光（维持粉红紧凑莲座，盛夏适当遮阴），高颗粒土；-2°C 前入室，冬季 3–4 周待底叶微皱再少水、忌叶心积水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/53.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/257507616/large.jpg`
  - `https://static.inaturalist.org/photos/399627760/large.jpeg`

## Plant #54

- 学名：`Haworthia arachnoidea`
- 中文名：曲水之宴 / 蛛丝十二卷
- 科（family）：Asphodelaceae
- 属（genus）：Haworthia
- 原生分布区（nativeRange）：南非
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：3/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：散射光
- 养护建议（careTip）：明亮散射光（东/西窗，忌强光烈日直晒），高颗粒多肉土；冬季入室（宜≥5–10°C），3–4 周干透少水一次、忌托盘积水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：已故
- 我的实拍：
  - 日期：`2022-11`；文件：`photos/54.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/44937180/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/277803144/large.jpg`

## Plant #55

- 学名：`Pachyphytum / x Pachyveria sp.`
- 中文名：厚叶草属 / 厚叶莲属（待确认）
- 科（family）：Crassulaceae
- 属（genus）：待核实
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Guessed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照至明亮光（南/西窗防徒长），高颗粒透水土；0°C 前入室，冬季 3–4 周干透少水、切勿擦碰或淋湿叶面粉霜。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/55.jpg`
- 参考图片：
  - `photos/55.jpg`

## Plant #56

- 学名：`Aloe melanacantha 'Ovaljaws'`
- 中文名：黑刺芦荟 'Ovaljaws'
- 科（family）：Asphodelaceae
- 属（genus）：Aloe
- 原生分布区（nativeRange）：南非、纳米比亚（园艺选育品种）
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：3/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：38°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：夏型种
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照或强明亮光（充足光照使黑刺粗壮浓黑），高颗粒排水土；不耐霜冻（0°C 前入室），冬季 3–4 周干透少水、严防冷湿烂根。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-10`；文件：`photos/56.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/21898899/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/261332846/large.jpg`

## Plant #57

- 学名：`Crassula ovata`
- 中文名：玉树 / 花月
- 科（family）：Crassulaceae
- 属（genus）：Crassula
- 原生分布区（nativeRange）：南非、莫桑比克
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：1/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照至半阴（每日 4–6 小时直射光），疏松颗粒多肉土；0°C 前入室放明亮窗台，冬季 3–4 周干透少水、停肥防烂根。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/57.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/241998621/large.jpeg`
  - `https://static.inaturalist.org/photos/229727669/large.jpeg`

## Plant #58

- 学名：`Unidentified (Glaucous rosette succulent)`
- 中文名：未鉴定（白粉莲座多肉）
- 科（family）：待核实
- 属（genus）：待核实
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Unknown`
- 稀有度（rarity）：待定
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：品种待定，按白粉莲座景天科通用养护：全日照至明亮光，50%+ 高颗粒土，0°C 前入室，冬季 3–4 周干透少水、忌叶心积水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/58.jpg`
- 参考图片：
  - `photos/58.jpg`

## Plant #59

- 学名：`Sedeveria 'Blue Mist'`
- 中文名：蓝雾景天石莲
- 科（family）：Crassulaceae
- 属（genus）：Sedeveria
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：3/5
- 最低耐受温度（minTemp）：-2°C
- 最高耐受温度（maxTemp）：34°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照至明亮光（保持蓝粉与红尖），高颗粒排水土；-2°C 前入室，冬季 3–4 周干透少水、忌冷湿积水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/59.jpg`
- 参考图片：
  - `photos/59.jpg`

## Plant #60

- 学名：`Euphorbia cv. 'Cocklebur'`
- 中文名：铁甲丸（苏珊娜×铁甲杂交）
- 科（family）：Euphorbiaceae
- 属（genus）：Euphorbia
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：3/5
- 最低耐受温度（minTemp）：5°C
- 最高耐受温度（maxTemp）：30°C
- 冬季是否彻底断水（winterWaterStop）：是
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：夏型种
- 光照需求（light）：柔和直射
- 养护建议（careTip）：明亮直射光，50%+ 高颗粒矿物土；冬季休眠常落叶，宜 ≥10°C 入室，冷凉房彻底断水防烂根；白色乳汁有毒，操作戴手套。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-11`；文件：`photos/60.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/665751107/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/318849208/large.jpeg`

## Plant #61

- 学名：`Aloe marlothii`
- 中文名：鬼切芦荟（马氏芦荟 / 山地芦荟）
- 科（family）：Asphodelaceae
- 属（genus）：Aloe
- 原生分布区（nativeRange）：博茨瓦纳、莫桑比克、南非、斯威士兰、津巴布韦
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：-4°C
- 最高耐受温度（maxTemp）：40°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：夏型种
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照（促成强壮棘刺与紧凑莲座），高颗粒排水土；干土短时可耐微霜但极忌冷湿烂根，冬季入室或防雨控水（约每月极少补水防皱）。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/61.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/200234980/large.jpeg`
  - `https://static.inaturalist.org/photos/160042805/large.jpeg`

## Plant #62

- 学名：`Unidentified (Echeveria / Graptoveria rosette)`
- 中文名：未鉴定（拟石莲/风车莲属）
- 科（family）：Crassulaceae
- 属（genus）：待核实
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Unknown`
- 稀有度（rarity）：待定
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：品种待定，按拟石莲/风车莲属通用养护：全日照，高颗粒排水土，0°C 前入室，冬季 3–4 周干透少水、忌叶心积水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-09`；文件：`photos/62.jpg`
- 参考图片：
  - `photos/62.jpg`

## Plant #63

- 学名：`Agave dragonis`
- 中文名：龙舌兰·龙趾（龙之龙舌兰）
- 科（family）：Asparagaceae
- 属（genus）：Agave
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：5/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：38°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：夏型种
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照且通风良好，高颗粒矿物土；冬季入室（5–10°C 冷凉处几乎不需浇水，15°C 以上暖气房每月最多极少补水），严禁叶心积水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-11`；文件：`photos/63.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/766681036/large.jpg`
  - `https://static.inaturalist.org/photos/606863881/large.jpg`

## Plant #64

- 学名：`Agave victoriae-reginae 'Superba'`
- 中文名：超级笹之雪（女王龙舌兰）
- 科（family）：Asparagaceae
- 属（genus）：Agave
- 原生分布区（nativeRange）：墨西哥
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：4/5
- 最低耐受温度（minTemp）：-10°C
- 最高耐受温度（maxTemp）：38°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：夏型种
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照（室内放南/西窗），高颗粒排水土；极耐干冷但极怕冬雨湿冷，阳台需防雨遮蔽或入室，冬季每月最多一次或低温下彻底控水、忌叶心积水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`shelter` — 阳台需防雨/遮蔽
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-11`；文件：`photos/64.jpg`
- 参考图片：
  - `https://static.inaturalist.org/photos/9808364/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/3601493/large.jpg`

## Plant #65

- 学名：`Cleistocactus winteri subsp. colademononis (syn. Hildewintera colademononis)`
- 中文名：猴尾柱
- 科（family）：Cactaceae
- 属（genus）：Cleistocactus
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：是
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：夏型种
- 光照需求（light）：柔和直射
- 养护建议（careTip）：吊盆垂挂、明亮直射光（盛夏适当遮阴），高颗粒仙人掌土；2°C 前入室，冬季保持 10–13°C 冷凉休眠并彻底断水，以促春夏季开花、防烂根。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-11`；文件：`photos/65.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/58489796/large.jpg`
  - `https://static.inaturalist.org/photos/68727723/large.jpeg`

## Plant #66

- 学名：`Kleinia stapeliiformis (syn. Senecio stapeliiformis)`
- 中文名：铁锡杖
- 科（family）：Asteraceae
- 属（genus）：Kleinia
- 原生分布区（nativeRange）：南非
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：3/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：柔和直射
- 养护建议（careTip）：明亮直射光（南/西窗防徒长），高颗粒透水土；不耐霜冻（宜 ≥10°C），冬季半休眠约每月少水一次防干瘪、停肥。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-11`；文件：`photos/66.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/94107457/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/94107449/large.jpeg`

## Plant #67

- 学名：`Agave titanota 'Mini'`
- 中文名：迷你严龙
- 科（family）：Asparagaceae
- 属（genus）：Agave
- 原生分布区（nativeRange）：墨西哥
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：5/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：38°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：夏型种
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照且通风良好，高颗粒矿物土；0°C 前入室，冬季冷凉处几乎断水、暖气房每月最多极少补水防干根。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-11`；文件：`photos/67.jpg`
- 参考图片：
  - 无

## Plant #68

- 学名：`Agave titanota 'Black & Blue' Variegata Marginata Aurea`
- 中文名：严龙·黑蓝黄覆轮锦（BB锦）
- 科（family）：Asparagaceae
- 属（genus）：Agave
- 原生分布区（nativeRange）：墨西哥
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：5/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：夏型种
- 光照需求（light）：柔和直射
- 养护建议（careTip）：明亮直射光（锦斑品种盛夏避正午暴晒防晒伤），高颗粒矿物土；锦株比原种更怕冷湿，入室宜 ≥5–10°C，冬季几乎断水或每月极少补水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-11`；文件：`photos/68.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/418917/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/11480223/large.jpeg`

## Plant #69

- 学名：`Agave titanota 'Juggernaut'`
- 中文名：严龙·破坏神（巨兽）
- 科（family）：Asparagaceae
- 属（genus）：Agave
- 原生分布区（nativeRange）：墨西哥
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：4/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：38°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：夏型种
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照且通风良好，高颗粒矿物土；0°C 前入室，冬季冷凉处几乎断水、暖气房每月最多极少补水，忌冷湿烂心。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-11`；文件：`photos/69.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/7017876/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/7014459/large.jpeg`

## Plant #70

- 学名：`Agave titanota 'Red Catweazle'`
- 中文名：严龙·红猫
- 科（family）：Asparagaceae
- 属（genus）：Agave
- 原生分布区（nativeRange）：墨西哥
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：4/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：38°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：夏型种
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照且通风良好，高颗粒矿物土；0°C 前入室，冬季冷凉处几乎断水、暖气房每月最多极少补水，忌冷湿烂心。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-11`；文件：`photos/70.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/766694920/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/766692726/large.jpg`

## Plant #71

- 学名：`Haworthia heidelbergensis 'Variegata'`
- 中文名：海德堡寿锦
- 科（family）：Asphodelaceae
- 属（genus）：Haworthia
- 原生分布区（nativeRange）：南非
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：5/5
- 最低耐受温度（minTemp）：5°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：散射光
- 养护建议（careTip）：明亮散射光（锦斑较娇嫩，忌强光直晒烤伤窗面），高颗粒透水土；5°C 前入室（宜 ≥10°C），冬季严寒期近断水或 3–4 周极少补水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-06`；文件：`photos/71.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/133596114/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/133596115/large.jpg`

## Plant #72

- 学名：`Haworthia cooperi var. venusta`
- 中文名：冰灯玉露 / 毛玉露
- 科（family）：Asphodelaceae
- 属（genus）：Haworthia
- 原生分布区（nativeRange）：南非
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：3/5
- 最低耐受温度（minTemp）：5°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：散射光
- 养护建议（careTip）：明亮散射光（柔和晨光可使玉露窗面晶莹，忌烈日），高颗粒排水土；入室宜 ≥10°C，冬季 3–4 周干透后少量沿盆边给水、停肥。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-06`；文件：`photos/72.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/15996424/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/55434529/large.jpg`

## Plant #73

- 学名：`Crassula ovata 'Variegata'`
- 中文名：花月锦 / 三色花月
- 科（family）：Crassulaceae
- 属（genus）：Crassula
- 原生分布区（nativeRange）：南非、莫桑比克
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：3/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：柔和直射
- 养护建议（careTip）：明亮直射光（维持三色锦斑，但盛夏烈日需适当遮阴防焦边），高颗粒排水土；入室宜 ≥5°C，冬季 4–6 周干透少水、停肥。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-11`；文件：`photos/73.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/290004254/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/282378973/large.jpeg`

## Plant #74

- 学名：`Agave isthmensis 'Ohi Raijin Shiro Nakafu'`
- 中文名：王妃雷神白中斑
- 科（family）：Asparagaceae
- 属（genus）：Agave
- 原生分布区（nativeRange）：墨西哥
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：4/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：38°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：夏型种
- 光照需求（light）：柔和直射
- 养护建议（careTip）：明亮直射光（中斑锦叶盛夏适当遮阴），50%+ 高颗粒排水土；不耐冷湿，入室宜 ≥5°C，冬季几乎断水或每月极少补水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-06`；文件：`photos/74.jpg`
- 参考图片：
  - `https://static.inaturalist.org/photos/24504208/large.jpg`
  - `https://static.inaturalist.org/photos/151821766/large.jpeg`

## Plant #75

- 学名：`Euphorbia neriifolia f. cristata 'Variegata'`
- 中文名：麒麟掌锦（金刚纂缀化锦）
- 科（family）：Euphorbiaceae
- 属（genus）：Euphorbia
- 原生分布区（nativeRange）：印度、孟加拉国、伊朗、缅甸、巴基斯坦、越南
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：4/5
- 最低耐受温度（minTemp）：10°C
- 最高耐受温度（maxTemp）：38°C
- 冬季是否彻底断水（winterWaterStop）：是
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：夏型种
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照或南/西窗强光（锦斑避盛夏正午暴晒），高颗粒仙人掌土；极其怕冷（≥10°C 入室过冬），冷凉房冬季休眠彻底断水防烂根；白色乳汁有毒刺激皮肤眼睛。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-08`；文件：`photos/75.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/115050827/large.jpeg`
  - `https://static.inaturalist.org/photos/112739878/large.jpeg`

## Plant #76

- 学名：`Euphorbia meloformis 'Variegata'`
- 中文名：贵青玉锦
- 科（family）：Euphorbiaceae
- 属（genus）：Euphorbia
- 原生分布区（nativeRange）：南非
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：5/5
- 最低耐受温度（minTemp）：5°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：是
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：夏型种
- 光照需求（light）：柔和直射
- 养护建议（careTip）：明亮直射光（锦株避盛夏强光暴晒），50%+ 高颗粒矿物土；冬季休眠入室（宜 ≥10°C）需彻底断水防烂根；白色乳汁有毒，操作戴手套。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-06`；文件：`photos/76.jpg`
- 参考图片：
  - `https://static.inaturalist.org/photos/19272617/large.jpg`
  - `https://static.inaturalist.org/photos/15091346/large.jpg`

## Plant #77

- 学名：`Crassula capitella 'Campfire'`
- 中文名：火祭
- 科（family）：Crassulaceae
- 属（genus）：Crassula
- 原生分布区（nativeRange）：南非、莱索托、纳米比亚
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：1/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照（强光与凉爽温差使叶片呈火红色），高颗粒排水土；0°C 前入室放南/西窗，冬季约每月干透少水一次、停肥。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-06`；文件：`photos/77.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/221799001/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/151691202/large.jpg`

## Plant #78

- 学名：`Cotyledon orbiculata var. orbiculata 'Engleri'`
- 中文名：银波锦（恩格勒福娘）
- 科（family）：Crassulaceae
- 属（genus）：Cotyledon
- 原生分布区（nativeRange）：安哥拉、南非、斯威士兰、莱索托、莫桑比克、纳米比亚
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：3/5
- 最低耐受温度（minTemp）：-4°C
- 最高耐受温度（maxTemp）：38°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照至明亮光（勿擦碰银白粉霜），高颗粒排水土；短时耐微霜但忌冬雨湿冷，宜防雨或入室，冬季极少给水（冷凉处可近断水）。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-06`；文件：`photos/78.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/109527619/large.jpeg`
  - `https://static.inaturalist.org/photos/372998/large.jpg`

## Plant #79

- 学名：`Curio articulatus (syn. Senecio articulatus)`
- 中文名：七宝树（烛台植物）
- 科（family）：Asteraceae
- 属（genus）：Curio
- 原生分布区（nativeRange）：南非
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：3/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：冬型种
- 光照需求（light）：全日照
- 养护建议（careTip）：冬型种（秋冬春生长、盛夏休眠落叶），1:1 高颗粒土；秋冬春生长期干透浇透（低于 10°C 控水），夏季休眠保持干燥、偶防干瘪极少给水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-12`；文件：`photos/79.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/277548317/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/143803379/large.jpeg`

## Plant #80

- 学名：`Sedum kimnachii`
- 中文名：金氏景天（韩国景天）
- 科（family）：Crassulaceae
- 属（genus）：Sedum
- 原生分布区（nativeRange）：墨西哥
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：3/5
- 最低耐受温度（minTemp）：-10°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照（强光下叶缘呈杏红黄色），高颗粒排水土；耐寒但极忌冬季冻雨湿涝，露养需排水极佳或防雨，盆栽冬季极少给水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`shelter` — 阳台需防雨/遮蔽
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-12`；文件：`photos/80.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/118455718/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/118455719/large.jpg`

## Plant #81

- 学名：`Petrosedum rupestre (syn. Sedum reflexum) 'Cushion Yellow'`
- 中文名：黄金反曲景天（黄金松叶景天）
- 科（family）：Crassulaceae
- 属（genus）：Petrosedum
- 原生分布区（nativeRange）：阿尔巴尼亚、奥地利、比利时、保加利亚、法国、捷克、斯洛伐克、丹麦、希腊、德国、匈牙利、意大利、巴尔干半岛、荷兰、挪威、波兰、罗马尼亚、西班牙、瑞典、瑞士、土耳其
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：1/5
- 最低耐受温度（minTemp）：-20°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：是（可露养耐雨）
- 生长季型（season）：夏型种
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照（维持金黄叶色），高颗粒砂砾透水土；极耐寒可露养，冬季露养不需浇水（依赖自然降水且忌积水），盆栽遮雨少水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`shelter` — 阳台需防雨/遮蔽
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-12`；文件：`photos/81.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/148595193/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/20954501/large.jpeg`

## Plant #82

- 学名：`Petrosedum rupestre (syn. Sedum reflexum) 'Angelina'`
- 中文名：安吉丽娜松叶景天（黄金松叶景天）
- 科（family）：Crassulaceae
- 属（genus）：Petrosedum
- 原生分布区（nativeRange）：阿尔巴尼亚、奥地利、比利时、保加利亚、法国、捷克、斯洛伐克、丹麦、希腊、德国、匈牙利、意大利、巴尔干半岛、荷兰、挪威、波兰、罗马尼亚、西班牙、瑞典、瑞士、土耳其
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：1/5
- 最低耐受温度（minTemp）：-20°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：是（可露养耐雨）
- 生长季型（season）：夏型种
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照（秋冬低温出橘红金黄冬色），高颗粒砂砾透水土；极耐寒可露养，冬季不需人工浇水且忌盆土积水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`shelter` — 阳台需防雨/遮蔽
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-12`；文件：`photos/82.jpg`
- 参考图片：
  - `https://static.inaturalist.org/photos/13138284/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/20709893/large.jpg`

## Plant #83

- 学名：`Phedimus spurius (syn. Sedum spurium) 'Red Carpet'`
- 中文名：红毯高加索景天（龙血景天）
- 科（family）：Crassulaceae
- 属（genus）：Phedimus
- 原生分布区（nativeRange）：伊朗、高加索地区、土耳其
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：1/5
- 最低耐受温度（minTemp）：-20°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：是（可露养耐雨）
- 生长季型（season）：夏型种
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照（强光与低温呈深酒红色），高颗粒排水土；极耐寒可露养，冬季露养不需浇水且防积水，盆栽防冻融胀裂。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`shelter` — 阳台需防雨/遮蔽
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-12`；文件：`photos/83.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/64664600/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/45433449/large.jpeg`

## Plant #84

- 学名：`Curio radicans (syn. Senecio radicans)`
- 中文名：弦月 / 香蕉串
- 科（family）：Asteraceae
- 属（genus）：Curio
- 原生分布区（nativeRange）：南非、莱索托、纳米比亚
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：29°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：散射光
- 养护建议（careTip）：明亮散射光或柔和日照（南/东/西窗防徒长），疏松排水土；不耐霜冻（宜 ≥7–10°C 入室），冬季 3–4 周干透少水、停肥。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-12`；文件：`photos/84.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/6227215/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/15099838/large.jpg`

## Plant #85

- 学名：`Glottiphyllum nelii`
- 中文名：宝绿（尼氏舌叶花）
- 科（family）：Aizoaceae
- 属（genus）：Glottiphyllum
- 原生分布区（nativeRange）：南非
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：3/5
- 最低耐受温度（minTemp）：-2°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：柔和直射
- 养护建议（careTip）：明亮直射光（盛夏避正午暴晒），高颗粒透水土；冬季入室（宜 ≥7–10°C），冬季严控或近断水防冷湿烂根。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-05`；文件：`photos/85.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/94794367/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/424838339/large.jpeg`

## Plant #86

- 学名：`Haworthiopsis limifolia 'Variegata'`
- 中文名：琉璃殿锦
- 科（family）：Asphodelaceae
- 属（genus）：Haworthiopsis
- 原生分布区（nativeRange）：斯威士兰、南非、莫桑比克
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：4/5
- 最低耐受温度（minTemp）：5°C
- 最高耐受温度（maxTemp）：30°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：散射光
- 养护建议（careTip）：明亮散射光或晨光（锦斑怕强光暴晒），高颗粒多肉土；5°C 前入室，约每月干透少水一次、忌叶心及盆底积水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-05`；文件：`photos/86.jpg`
- 参考图片：
  - 无

## Plant #87

- 学名：`Euphorbia obesa`
- 中文名：布纹球 / 晃玉
- 科（family）：Euphorbiaceae
- 属（genus）：Euphorbia
- 原生分布区（nativeRange）：南非
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：是
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：夏型种
- 光照需求（light）：柔和直射
- 养护建议（careTip）：明亮直射光（每日约 6 小时防徒长），50%+ 高颗粒矿物土；冬季休眠入室（宜 ≥5°C）需彻底断水防烂根；白色乳汁有毒。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-06`；文件：`photos/87.jpg`
- 参考图片：
  - `https://static.inaturalist.org/photos/19272896/large.jpg`
  - `https://static.inaturalist.org/photos/19272561/large.jpg`

## Plant #88

- 学名：`Crassula deceptor`
- 中文名：白妙（巴氏青锁龙）
- 科（family）：Crassulaceae
- 属（genus）：Crassula
- 原生分布区（nativeRange）：南非、纳米比亚
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：3/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：冬型种
- 光照需求（light）：全日照
- 养护建议（careTip）：冬型种（秋冬春生长、盛夏休眠期控水防闷烂），全日照或南/西窗强光（维持灰白紧致叶型），高颗粒透水土；入室宜 ≥5°C，冬季 2–3 周干透极少给水、停肥防烂根。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-05`；文件：`photos/88.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/15108632/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/156994341/large.jpeg`

## Plant #89

- 学名：`Haworthia retusa`
- 中文名：寿（星之寿 / 窗寿）
- 科（family）：Asphodelaceae
- 属（genus）：Haworthia
- 原生分布区（nativeRange）：南非
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：散射光
- 养护建议（careTip）：明亮散射光（东/西窗，忌强光烤伤窗面），高颗粒多肉土；冬季入室，约每月干透少水一次、忌叶心及盆底积水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-05`；文件：`photos/89.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/15193565/large.jpg`
  - `https://static.inaturalist.org/photos/438203681/large.jpeg`

## Plant #90

- 学名：`Echeveria 'Pig Nose'`
- 中文名：猪鼻拟石莲（喇叭粉红）
- 科（family）：Crassulaceae
- 属（genus）：Echeveria
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：4/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照或南/西窗强光（盛夏适当遮阴通风），高颗粒排水土；入室防冻，冬季 3–4 周干透少水、严禁叶心积水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-05`；文件：`photos/90.jpg`
- 参考图片：
  - 无

## Plant #91

- 学名：`Euphorbia mammillaris 'Variegata'`
- 中文名：白桦麒麟
- 科（family）：Euphorbiaceae
- 属（genus）：Euphorbia
- 原生分布区（nativeRange）：南非
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：7°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：是
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：夏型种
- 光照需求（light）：柔和直射
- 养护建议（careTip）：明亮直射光（锦斑避盛夏烈日灼伤），50%+ 高颗粒矿物土；怕冷（宜 ≥10°C 入室），冷凉房冬季休眠彻底断水防烂根；乳汁有毒。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-05`；文件：`photos/91.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/621980552/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/74388936/large.jpeg`

## Plant #92

- 学名：`Echeveria 'Cubic Frost'`
- 中文名：立方冻 / 立体霜
- 科（family）：Crassulaceae
- 属（genus）：Echeveria
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照（南/西窗保粉紫霜色，勿擦白粉），高颗粒透水土；0°C 前入室，冬季 3–4 周干透少水、忌叶心积水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-05`；文件：`photos/92.jpg`
  - 日期：`2025-03`；文件：`photos/92_2025-03.jpg`
- 参考图片：
  - 无

## Plant #93

- 学名：`Kleinia petraea (syn. Senecio jacobsenii) 'Variegata'`
- 中文名：雅乐之华 / 垂盆千里光锦
- 科（family）：Asteraceae
- 属（genus）：Kleinia
- 原生分布区（nativeRange）：肯尼亚、坦桑尼亚
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：3/5
- 最低耐受温度（minTemp）：5°C
- 最高耐受温度（maxTemp）：30°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：柔和直射
- 养护建议（careTip）：明亮直射光（维持紫红锦斑，避盛夏烈日），高颗粒排水土；5°C 前入室，冬季半休眠约每月干透少水一次、停肥。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-05`；文件：`photos/93.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/112992747/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/15527180/large.jpg`

## Plant #94

- 学名：`Aeonium 'Medusa' (Pink)`
- 中文名：美杜莎法师（粉美杜莎）
- 科（family）：Crassulaceae
- 属（genus）：Aeonium
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：4/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：30°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：冬型种
- 光照需求（light）：柔和直射
- 养护建议（careTip）：冬型种（秋冬春生长、盛夏半休眠），柔和直射光，高颗粒透水土；冬季放南/西明亮窗台，表土干约 3cm 即浇透（阴冷则控水），盛夏休眠期严格遮阴控水防焦边。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-05`；文件：`photos/94.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/717410248/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/60179112/large.jpg`

## Plant #95

- 学名：`Aeonium 'Black Poison' Variegata`
- 中文名：黑毒法师锦 / 巫毒法师锦
- 科（family）：Crassulaceae
- 属（genus）：Aeonium
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：5/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：30°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：冬型种
- 光照需求（light）：柔和直射
- 养护建议（careTip）：冬型种（秋冬春生长、盛夏半休眠），柔和直射光，高颗粒透水土；冬季入室放明亮窗台，表土干透即浇（阴冷控水），盛夏休眠期严格遮阴断水或极少水防焦边。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-05`；文件：`photos/95.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/168049701/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/691864989/large.jpg`

## Plant #96

- 学名：`Cotyledon flanaganii 'Variegata' (Long Leaf)`
- 中文名：长叶弗拉纳根福娘锦（长叶银波锦）
- 科（family）：Crassulaceae
- 属（genus）：Cotyledon
- 原生分布区（nativeRange）：南非
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：4/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：柔和直射
- 养护建议（careTip）：明亮直射光（锦株盛夏避强光暴晒），高颗粒排水土；入室防冻，冬季约 3–4 周待叶微皱再少水、忌冷湿积水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-05`；文件：`photos/96.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/15117550/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/166417824/large.jpg`

## Plant #97

- 学名：`Crassula ovata 'Hummel's Sunset' Variegata`
- 中文名：落日之雁锦（黄金花月锦）
- 科（family）：Crassulaceae
- 属（genus）：Crassula
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：4/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：强直射光维持金黄与红边锦斑（盛夏适当遮阴），高颗粒透水土；入室防冻，冬季 4–6 周干透少水、停肥。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-05`；文件：`photos/97.jpg`
- 参考图片：
  - 无

## Plant #98

- 学名：`Astrophytum myriostigma`
- 中文名：鸾凤玉
- 科（family）：Cactaceae
- 属（genus）：Astrophytum
- 原生分布区（nativeRange）：墨西哥
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：是
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：夏型种
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照（每日 ≥6 小时），50–80% 高颗粒矿物土；2°C 前入室放冷凉处（宜 ≥5–10°C），冬季休眠期彻底断水（微皱属正常），春暖再恢复浇水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-05`；文件：`photos/98.jpg`
- 参考图片：
  - `https://static.inaturalist.org/photos/74623719/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/59637664/large.jpeg`

## Plant #99

- 学名：`x Graptoveria 'Titubans' Variegata`
- 中文名：白牡丹锦
- 科（family）：Crassulaceae
- 属（genus）：Graptoveria
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：4/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：柔和直射
- 养护建议（careTip）：明亮直射光（南/西窗，锦株盛夏避烈日），高颗粒排水土；入室宜 ≥5°C，冬季约每月少水一次防干瘪、忌叶心积水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-06`；文件：`photos/99.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/486342238/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/497400365/large.jpeg`

## Plant #100

- 学名：`Haworthia truncata`
- 中文名：玉扇
- 科（family）：Asphodelaceae
- 属（genus）：Haworthia
- 原生分布区（nativeRange）：南非
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：3/5
- 最低耐受温度（minTemp）：5°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：散射光
- 养护建议（careTip）：明亮散射光（忌强光直晒烤伤平截窗面），深盆配高颗粒矿物土；入室宜 ≥10°C，冬季冷凉处近断水或仅偶防皱极少补水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-05`；文件：`photos/100.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/15389987/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/15960019/large.jpg`

## Plant #101

- 学名：`Aeonium 'Sunburst'`
- 中文名：灿烂法师（日光法师锦）
- 科（family）：Crassulaceae
- 属（genus）：Aeonium
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：30°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：冬型种
- 光照需求（light）：柔和直射
- 养护建议（careTip）：冬型种（秋冬春生长、盛夏休眠），柔和直射光，高颗粒透水土；冬季放明亮窗台表土干透即浇（锦斑较娇嫩忌冷湿），盛夏休眠期严格遮阴控水防焦边。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-05`；文件：`photos/101.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/264021916/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/94627756/large.jpg`

## Plant #102

- 学名：`Crassula columella`
- 中文名：小柱青锁龙（柱状青锁龙）
- 科（family）：Crassulaceae
- 属（genus）：Crassula
- 原生分布区（nativeRange）：南非
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：3/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：冬型种
- 光照需求（light）：全日照
- 养护建议（careTip）：冬型种（秋冬春生长、盛夏休眠期控水防闷烂），全日照或南/西窗强光（维持紧凑柱状与红褐色叶尖），高颗粒矿物土；入室宜 10–15°C（最低 2°C），冬季 3–4 周干透少水、停肥。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-05`；文件：`photos/102.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/15209017/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/15578027/large.jpg`

## Plant #103

- 学名：`Echeveria 'Trumpet Pinky'`
- 中文名：粉红喇叭（喇叭粉红）
- 科（family）：Crassulaceae
- 属（genus）：Echeveria
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：4/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照或南/西窗强光（盛夏适当遮阴通风），高颗粒排水土；入室防冻，冬季 3–4 周干透少水、严禁叶心积水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-05`；文件：`photos/103.jpg`
- 参考图片：
  - 无

## Plant #104

- 学名：`Sansevieria ehrenbergii 'Samurai' (syn. Dracaena hanningtonii)`
- 中文名：武士虎尾兰（小武士）
- 科（family）：Asparagaceae
- 属（genus）：Sansevieria
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：3/5
- 最低耐受温度（minTemp）：10°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：夏型种
- 光照需求（light）：散射光
- 养护建议（careTip）：明亮散射光或柔和日照，高颗粒透气土；极怕冷湿（≥10–12°C 入室过冬），冬季 4–8 周待盆土彻底干透后极少给水、停肥。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-06`；文件：`photos/104.jpg`
- 参考图片：
  - `https://static.inaturalist.org/photos/169493068/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/328546638/large.jpeg`

## Plant #105

- 学名：`Anacampseros telephiastrum f. variegata 'Sunrise'`
- 中文名：樱吹雪 / 吹雪之松锦
- 科（family）：Anacampserotaceae
- 属（genus）：Anacampseros
- 原生分布区（nativeRange）：南非
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：夏型种
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照或强明亮光维持粉紫锦色，高颗粒矿物土；入室宜 ≥3–5°C，冬季休眠几乎断水或每 3–4 周极少补水防干根。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-04`；文件：`photos/105.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/243084818/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/132342333/large.jpeg`

## Plant #106

- 学名：`Sempervivum arachnoideum`
- 中文名：卷绢 / 蛛丝长生草
- 科（family）：Crassulaceae
- 属（genus）：Sempervivum
- 原生分布区（nativeRange）：奥地利、法国、德国、意大利、西班牙、瑞士
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：1/5
- 最低耐受温度（minTemp）：-25°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：是（可露养耐雨）
- 生长季型（season）：夏型种
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照（至少 6 小时），极高颗粒砂石土（忌粘重积水）；极耐寒可巴黎露养过冬，冬季露养不需浇水且注意蛛丝绒毛处勿长期积涝；单芽开花后枯萎由侧芽延续。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`shelter` — 阳台需防雨/遮蔽
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-04`；文件：`photos/106.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/26684735/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/229688653/large.jpg`

## Plant #107

- 学名：`Fenestraria rhopalophylla`
- 中文名：五十铃玉 / 群玉
- 科（family）：Aizoaceae
- 属（genus）：Fenestraria
- 原生分布区（nativeRange）：南非、纳米比亚
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：30°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：冬型种
- 光照需求（light）：全日照
- 养护建议（careTip）：冬型种（秋冬春生长、盛夏休眠），南/东窗强光配极高颗粒土（红陶盆佳）；秋冬春生长期等盆土全干且窗面微皱再浇透，阴冷环境需减水防烂。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-04`；文件：`photos/107.jpg`
- 参考图片：
  - `https://static.inaturalist.org/photos/214360908/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/724614543/large.jpg`

## Plant #108

- 学名：`Aeonium 'Green Tea'`
- 中文名：绿茶法师
- 科（family）：Crassulaceae
- 属（genus）：Aeonium
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：3/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：30°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：冬型种
- 光照需求（light）：柔和直射
- 养护建议（careTip）：冬型种（秋冬春生长、盛夏半休眠），高颗粒透水土；明亮散射光或柔和直射光（盛夏忌暴晒防锦斑晒伤），冬季入室放明亮窗台、表土干约 3cm 即浇透（阴冷则控水），盛夏遮阴控水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-04`；文件：`photos/108.jpg`
- 参考图片：
  - 无

## Plant #109

- 学名：`Cotyledon tomentosa 'Variegata'`
- 中文名：熊童子锦
- 科（family）：Crassulaceae
- 属（genus）：Cotyledon
- 原生分布区（nativeRange）：南非
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：4/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：冬型种
- 光照需求（light）：柔和直射
- 养护建议（careTip）：冬型种（秋冬春生长、盛夏休眠期严格控水遮阴防闷烂），明亮散射光或柔和直射光（锦斑比绿熊更怕暴晒和冷湿），高颗粒土；入室放南/东窗，冬季 3–4 周待叶微皱沿盆边少水，切忌沾湿绒毛叶。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-04`；文件：`photos/109.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/45526945/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/43240133/large.jpeg`

## Plant #110

- 学名：`Crassula rupestris subsp. marnieriana (Baby's Necklace)`
- 中文名：钱串 / 串钱景天
- 科（family）：Crassulaceae
- 属（genus）：Crassula
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：柔和直射
- 养护建议（careTip）：明亮直射光（4–6 小时维持紧凑红边），高颗粒排水土；0°C 前入室，冬季 3–4 周干透少水、停肥防烂根。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-04`；文件：`photos/110.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/24297277/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/238439806/large.jpg`

## Plant #111

- 学名：`Conophytum bilobum subsp. altum (L.Bolus) S.A.Hammer`
- 中文名：口笛
- 科（family）：Aizoaceae
- 属（genus）：Conophytum
- 原生分布区（nativeRange）：南非
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：3/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：冬型种
- 光照需求（light）：全日照
- 养护建议（careTip）：冬型种（秋冬生长、盛夏休眠退皮），极高颗粒矿物土；秋冬保持明亮，约 2–3 周晴朗上午干透微皱再浇；盛夏休眠几乎断水且勿剥未干枯旧皮。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-08`；文件：`photos/111.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/229917865/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/15308253/large.jpg`

## Plant #112

- 学名：`Titanopsis calcarea`
- 中文名：天女
- 科（family）：Aizoaceae
- 属（genus）：Titanopsis
- 原生分布区（nativeRange）：南非
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：-10°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：冬型种
- 光照需求（light）：全日照
- 养护建议（careTip）：冬型种（晚秋至冬生长开花、盛夏休眠），纯颗粒/极低有机质土；虽耐干冷但极忌冬季冷湿（入室/防雨更稳妥，冷湿下少水或近断水），夏季控水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`shelter` — 阳台需防雨/遮蔽
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-11`；文件：`photos/112.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/205712227/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/186422272/large.jpeg`

## Plant #113

- 学名：`Aeonium saundersii`
- 中文名：桑德斯莲
- 科（family）：Crassulaceae
- 属（genus）：Aeonium
- 原生分布区（nativeRange）：西班牙
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：4/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：30°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：冬型种
- 光照需求（light）：全日照
- 养护建议（careTip）：冬型种（秋冬春生长、盛夏休眠包裹成“玫瑰球”属正常休眠），高颗粒透水土；秋冬春干透浇透，盛夏遮阴大幅控水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-11`；文件：`photos/113.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/723246217/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/132614370/large.jpg`

## Plant #114

- 学名：`Graptosedum 'Paseo'`
- 中文名：Paseo 景天杂交种
- 科（family）：Crassulaceae
- 属（genus）：Graptosedum
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：3/5
- 最低耐受温度（minTemp）：-2°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照（维持粉橙/金属质感），高颗粒排水土；-2°C 前入室放南窗，冬季 3–4 周干透少水、停肥防徒长烂根。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2025-03`；文件：`photos/114.jpg`
- 参考图片：
  - 无

## Plant #115

- 学名：`Echeveria pulvinata 'Devotion'`
- 中文名：锦司晃（Devotion）
- 科（family）：Crassulaceae
- 属（genus）：Echeveria
- 原生分布区（nativeRange）：墨西哥
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：-2°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：柔和直射
- 养护建议（careTip）：明亮直射光（南/东窗维持红绒叶缘），高颗粒透水土；宜 ≥5°C 入室，冬季 4–6 周干透后直接浇土面、严禁淋湿绒毛叶心。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2025-03`；文件：`photos/115.jpg`
- 参考图片：
  - 无

## Plant #116

- 学名：`Cotyledon orbiculata var. oblonga`
- 中文名：银波锦（长圆叶变种）
- 科（family）：Crassulaceae
- 属（genus）：Cotyledon
- 原生分布区（nativeRange）：安哥拉、南非、斯威士兰、莱索托、莫桑比克、纳米比亚
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：-4°C
- 最高耐受温度（maxTemp）：38°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照至明亮光（护银白粉霜），高颗粒排水土；短时耐微霜但忌冬雨湿冷，宜防雨或入室，冬季极少给水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2025-03`；文件：`photos/116.jpg`
- 参考图片：
  - 无

## Plant #117

- 学名：`Sedum hirsutum subsp. baeticum`
- 中文名：毛叶景天（贝蒂卡亚种）
- 科（family）：Crassulaceae
- 属（genus）：Sedum
- 原生分布区（nativeRange）：法国、意大利、摩洛哥、葡萄牙、西班牙
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：3/5
- 最低耐受温度（minTemp）：-15°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：夏型种
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照（至少 6 小时），30–40%+ 高颗粒岩石土；耐寒但极忌冬季冻雨湿涝（露养须防雨或排水极佳），冬季不需人工浇水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`shelter` — 阳台需防雨/遮蔽
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2025-03`；文件：`photos/117.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/114368027/large.jpeg`
  - `https://static.inaturalist.org/photos/290842470/large.jpg`

## Plant #118

- 学名：`Pachyveria scheideckeri 'Albocarinata'`
- 中文名：Albocarinata 厚叶莲
- 科（family）：Crassulaceae
- 属（genus）：Pachyveria
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：3/5
- 最低耐受温度（minTemp）：-2°C
- 最高耐受温度（maxTemp）：34°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照或南/西窗强光，高颗粒排水土；-2°C 前入室，冬季 3–4 周干透少水、切勿淋湿叶心及擦碰白粉。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2025-03`；文件：`photos/118.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/166580081/large.jpg`

## Plant #119

- 学名：`Echeveria subcorymbosa Lau 026`
- 中文名：劳氏拟石莲（Lau 026）
- 科（family）：Crassulaceae
- 属（genus）：Echeveria
- 原生分布区（nativeRange）：墨西哥
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：4/5
- 最低耐受温度（minTemp）：-2°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照（夏季高温适当遮阴通风），高颗粒透水土；-2°C 前入室放南窗，冬季 3–4 周干透少水、严禁叶心积水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2025-03`；文件：`photos/119.jpg`
- 参考图片：
  - `https://static.inaturalist.org/photos/733662273/large.jpg`

## Plant #120

- 学名：`Crassula orbiculata`
- 中文名：圆叶青锁龙
- 科（family）：Crassulaceae
- 属（genus）：Crassula
- 原生分布区（nativeRange）：南非
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：-2°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：柔和直射
- 养护建议（careTip）：明亮直射光至半阴，高颗粒多肉土；-2°C 前入室，冬季 3–4 周干透少水、停肥防烂根。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2025-03`；文件：`photos/120.jpg`
- 参考图片：
  - 无

## Plant #121

- 学名：`Echeveria tolimanensis`
- 中文名：托利曼拟石莲
- 科（family）：Crassulaceae
- 属（genus）：Echeveria
- 原生分布区（nativeRange）：墨西哥
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：4/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照至明亮光（夏季热浪适当遮阴），高颗粒透水土；0°C 前入室，冬季 3–4 周干透少水、忌叶心积水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2025-03`；文件：`photos/121.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/115208691/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/118068075/large.jpeg`

## Plant #122

- 学名：`Crassula 'Benjamin'`
- 中文名：Benjamin 青锁龙
- 科（family）：Crassulaceae
- 属（genus）：Crassula
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：4/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：明亮直射光（维持紧凑株型），高颗粒多肉土；0°C 前入室，冬季 3–4 周干透少水、停肥防烂根。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2025-03`；文件：`photos/122.jpg`
- 参考图片：
  - 无

## Plant #124

- 学名：`Graptoveria 'Arje'`
- 中文名：Arje 拟石莲杂交种
- 科（family）：Crassulaceae
- 属（genus）：Graptoveria
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：3/5
- 最低耐受温度（minTemp）：-2°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照或南/西窗强光，高颗粒排水土；-2°C 前入室，冬季 3–4 周干透少水、忌叶心积水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2025-03`；文件：`photos/124.jpg`
- 参考图片：
  - 无

## Plant #125

- 学名：`Sedum burrito`
- 中文名：丸叶新玉缀
- 科（family）：Crassulaceae
- 属（genus）：Sedum
- 原生分布区（nativeRange）：墨西哥
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：1/5
- 最低耐受温度（minTemp）：5°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：柔和直射
- 养护建议（careTip）：吊盆养在少碰触处（圆胖叶片极易脱落），明亮柔和直射光（缺直射光易拉长掉叶）；5°C 前入室（宜 ≥10°C），冬季约每月干透后少水一次防烂根。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2025-03`；文件：`photos/125.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/563230971/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/702489193/large.jpg`

## Plant #126

- 学名：`Aloe aristata`
- 中文名：绫锦芦荟
- 科（family）：Asphodelaceae
- 属（genus）：Aristaloe
- 原生分布区（nativeRange）：南非、莱索托
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：1/5
- 最低耐受温度（minTemp）：-4°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照至明亮散射光，高颗粒透水土；干土短时耐低温但忌冬雨积水，宜防雨或入室，冬季约每月少水一次且忌叶心积水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2025-03`；文件：`photos/126.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/21255998/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/227900560/large.jpeg`

## Plant #127

- 学名：`Sedum clavatum`
- 中文名：薄叶景天
- 科（family）：Crassulaceae
- 属（genus）：Sedum
- 原生分布区（nativeRange）：墨西哥
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：-2°C
- 最高耐受温度（maxTemp）：36°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照或南窗强光（强光景天，散射光极易徒长；盛夏略遮阴通风），高颗粒红陶盆佳；入室过冬，冬季约每月待叶片微皱再少水、忌冷湿。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2025-03`；文件：`photos/127.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/4138747/large.JPG`

## Plant #128

- 学名：`Crassula swazensis 'Variegata'`
- 中文名：斑锦斯瓦济青锁龙
- 科（family）：Crassulaceae
- 属（genus）：Crassula
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：4/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：柔和直射
- 养护建议（careTip）：明亮散射光或柔和直射光（锦斑避盛夏暴晒），高颗粒排水土；2°C 前入室，冬季 3–4 周干透少水、停肥。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2025-03`；文件：`photos/128.jpg`
- 参考图片：
  - 无

## Plant #129

- 学名：`Echeveria agavoides`
- 中文名：东云 / 魅惑之宵（口红）
- 科（family）：Crassulaceae
- 属（genus）：Echeveria
- 原生分布区（nativeRange）：墨西哥
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：1/5
- 最低耐受温度（minTemp）：-2°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照（南窗维持硬朗莲座与红尖），高颗粒透水土；-2°C 前入室，冬季 3–4 周干透少水、严禁水留叶心防黑腐。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2025-03`；文件：`photos/129.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/84894740/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/60660051/large.jpg`

## Plant #130

- 学名：`Aeonium nigrum (syn. Aeonium arboreum 'Atropurpureum')`
- 中文名：黑法师
- 科（family）：Crassulaceae
- 属（genus）：Aeonium
- 原生分布区（nativeRange）：摩洛哥、加那利群岛（园艺栽培品种）
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：1/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：30°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：冬型种
- 光照需求（light）：全日照
- 养护建议（careTip）：冬型种（秋冬春生长、盛夏半休眠），高颗粒透水土；强光维持黑紫色，冬季入室放明亮窗台、表土干透即浇（阴冷控水），盛夏遮阴控水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2023-05`；文件：`photos/130.jpg`
- 参考图片：
  - `https://static.inaturalist.org/photos/184806624/large.jpg`
  - `https://static.inaturalist.org/photos/688437253/large.jpg`

## Plant #131

- 学名：`Gymnocalycium horstii`
- 中文名：魔天龙（霍斯特裸萼球）
- 科（family）：Cactaceae
- 属（genus）：Gymnocalycium
- 原生分布区（nativeRange）：巴西（南里奥格兰德州）
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：是
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：夏型种
- 光照需求（light）：全日照
- 养护建议（careTip）：明亮光照或柔和直射光（盛夏忌暴晒），50%+ 高颗粒透水土（喜微酸性至中性、忌石灰质硬水）；0°C 前入室，冬季休眠期彻底断水防冷湿烂根。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-11`；文件：`photos/131.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/351318384/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/254796824/large.jpg`

## Plant #132

- 学名：`Sedum spathulifolium 'Cape Blanco'`
- 中文名：白厚叶景天（匙叶景天 'Cape Blanco'）
- 科（family）：Crassulaceae
- 属（genus）：Sedum
- 原生分布区（nativeRange）：北美西部（俄勒冈州至加利福尼亚州沿海）
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：-20°C
- 最高耐受温度（maxTemp）：30°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：是（可露养耐雨）
- 生长季型（season）：夏型种
- 光照需求（light）：全日照
- 养护建议（careTip）：明亮光照或全日照（盛夏高温略遮阴并保持通风），高颗粒砂砾透水土；极耐寒可巴黎阳台露养，冬季不需人工浇水且忌盆土积水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`shelter` — 阳台需防雨/遮蔽
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-12`；文件：`photos/132.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/284103606/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/392247838/large.jpg`

## Plant #133

- 学名：`Lithops karasmontana`
- 中文名：花纹玉 / 生石花
- 科（family）：Aizoaceae
- 属（genus）：Lithops
- 原生分布区（nativeRange）：纳米比亚
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：是
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：强直射光或南窗明亮光，80%+ 纯颗粒矿物土；冬季入室（宜 ≥5°C）并从入冬至春季蜕皮完成期间彻底断水，待旧叶完全干瘪吸收后再恢复少量给水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-12`；文件：`photos/133.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/15949279/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/584930672/large.jpg`

## Plant #134

- 学名：`Echeveria 'Raindrops'`
- 中文名：雨滴拟石莲（待确认）
- 科（family）：Crassulaceae
- 属（genus）：Echeveria
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Guessed`
- 稀有度（rarity）：3/5
- 最低耐受温度（minTemp）：0°C
- 最高耐受温度（maxTemp）：32°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照或南窗强光（充足温差与强光促出叶面“雨滴”疣突与红边），高颗粒排水土；0°C 前入室，冬季 3–4 周干透少水、严禁水留叶心。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-06`；文件：`photos/134.jpg`
- 参考图片：
  - 无

## Plant #135

- 学名：`Pachyveria glauca`
- 中文名：玉宝石 / 小宝石（厚叶石莲）
- 科（family）：Crassulaceae
- 属（genus）：Pachyveria
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：-2°C
- 最高耐受温度（maxTemp）：34°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照或南窗强光（维持蓝绿白粉与棱面光泽），高颗粒透水土；-2°C 前入室，冬季 3–4 周干透少水、忌叶心积水。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-06`；文件：`photos/135.jpg`
- 参考图片：
  - 无

## Plant #136

- 学名：`Opuntia monacantha f. variegata`
- 中文名：圣衣掌 / 金武扇锦（斑叶单刺仙人掌）
- 科（family）：Cactaceae
- 属（genus）：Opuntia
- 原生分布区（nativeRange）：巴西、阿根廷、乌拉圭、巴拉圭
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：1/5
- 最低耐受温度（minTemp）：2°C
- 最高耐受温度（maxTemp）：38°C
- 冬季是否彻底断水（winterWaterStop）：是
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：夏型种
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照或南窗强光（充足光照维持黄白锦斑与红嫩新芽），50%+ 高颗粒透水土；2°C 前入室，冬季休眠期彻底断水防冷湿烂根。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-05`；文件：`photos/136.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/201154168/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/471214934/large.jpeg`

## Plant #137

- 学名：`Echeveria 'Blue Bird'`
- 中文名：蓝鸟拟石莲
- 科（family）：Crassulaceae
- 属（genus）：Echeveria
- 原生分布区（nativeRange）：待核实
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：-2°C
- 最高耐受温度（maxTemp）：34°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：春秋型
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照（勿擦碰厚白粉，强光温差出粉红叶尖），高颗粒排水土；-2°C 前入室，冬季 3–4 周干透少水、严禁水留叶心。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-06`；文件：`photos/137.jpg`
- 参考图片：
  - 无

## Plant #138

- 学名：`Espostoa lanata`
- 中文名：老乐 / 秘鲁老翁柱（待确认）
- 科（family）：Cactaceae
- 属（genus）：Espostoa
- 原生分布区（nativeRange）：秘鲁、厄瓜多尔
- 鉴定状态：`Guessed`
- 稀有度（rarity）：2/5
- 最低耐受温度（minTemp）：5°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：是
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：夏型种
- 光照需求（light）：全日照
- 养护建议（careTip）：全日照或南窗强光（充足光照使白色绒毛更浓密），50%+ 高颗粒矿物土；5°C 前入室（宜 ≥8–10°C），冬季休眠期彻底断水，切忌向绒毛淋水防发黄烂茎。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2022-08`；文件：`photos/138.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/602050161/large.jpg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/193042092/large.jpg`

## Plant #139

- 学名：`Kalanchoe laetivirens`
- 中文名：蕾丝姑娘（鲜绿落地生根）
- 科（family）：Crassulaceae
- 属（genus）：Kalanchoe
- 原生分布区（nativeRange）：马达加斯加
- 鉴定状态：`Confirmed`
- 稀有度（rarity）：1/5
- 最低耐受温度（minTemp）：5°C
- 最高耐受温度（maxTemp）：35°C
- 冬季是否彻底断水（winterWaterStop）：否
- 巴黎露养耐淋雨（rainHardy）：否（需防雨或入室）
- 生长季型（season）：夏型种
- 光照需求（light）：柔和直射
- 养护建议（careTip）：明亮光照带柔和直射光（南/东/西窗防徒长），疏松排水土；不耐霜冻（宜 ≥10°C 入室，最低 5°C），冬季 3–5 周干透少水、停肥防黑腐；叶缘不定芽极易落地自播；全株含强心苷对宠物及人有毒。
- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：`indoor` — 冬季需入室
- 最低耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 最高耐受温度来源：
  - 暂无已核实来源；当前温度值未核实。
- 在养状态：在养
- 我的实拍：
  - 日期：`2026-12`；文件：`photos/139.jpg`
- 参考图片：
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/486705068/large.jpeg`
  - `https://inaturalist-open-data.s3.amazonaws.com/photos/185541233/large.jpg`
