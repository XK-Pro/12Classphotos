/* ============================================================
   照片数据 —— 添加新照片就照下面的格式加一条
   src      : 图片路径（图片放在 photos 文件夹里）
   title    : 照片标题
   date     : 拍摄日期（随便写，如 2024-05-01 或「初三上学期」）
   category : 分类（如：初一 / 初二 / 初三 / 活动 / 毕业，筛选按钮会自动生成）
   people   : 照片里的人
   desc     : 这张照片背后的故事、想说的话
   ============================================================ */

const PHOTOS = [
  {
    src: "photos/mmexport1798104237702.jpg",
    title: "庄树庸 测试图片",
    date: "2067-06-07",
    category: "初三",
    people: "200元",
    desc: "这张是测试,更多图片正在持续上传"
  }
,
  {
    src: "photos/up-20261227-150859-1022.jpg",
    title: "周三化学实验晚托灏尧截图",
    date: "2026-12-27",
    category: "初三",
    people: "谢灏尧",
    desc: ""
  }
,
  {
    src: "photos/up-20261227-153222-2223.jpg",
    title: "早期jy和尧鸡约会珍贵影像",
    date: "2026-12-27",
    category: "初一",
    people: "",
    desc: ""
  }
,
  {
    src: "photos/up-20261227-155738-7295.jpg",
    title: "今天制作*吧",
    date: "2026-12-27",
    category: "初二",
    people: "老霸道ht、两百块🌲庸",
    desc: "早期人类制作*吧"
  }
,
  {
    src: "photos/up-20261227-160539-5140.jpg",
    title: "无题",
    date: "2026-12-27",
    category: "初一",
    people: "",
    desc: "当时去中山公园拍特色作业，然后一群人从中山公园沿着海滨路走回家"
  }
,
  {
    src: "photos/up-20261227-163820-4085.jpg",
    title: "校运会合照",
    date: "2026-12-27",
    category: "初三",
    people: "男生合照",
    desc: "校运会的男生合照 一堆人在串tx"
  }
,
  {
    src: "photos/up-20261227-163919-9410.jpg",
    title: "小猫庄树庸",
    date: "2026-12-27",
    category: "初二",
    people: "庄树庸",
    desc: "雷霆手机拍到的雷霆照片"
  }
,
  {
    src: "photos/up-20261227-164301-4042.jpg",
    title: "4×100出征照",
    date: "2026-12-27",
    category: "初三",
    people: "林博,余梓涵,卢若诗,陈梓妍",
    desc: "初三校运会的4×100出征人员 虽然到后面成绩没上榜🫢"
  }
,
  {
    src: "photos/up-20261227-172711-7857.jpg",
    title: "8.9生日凯哥天台yin吧",
    date: "2026-12-27",
    category: "活动",
    people: "",
    desc: "尧洞里面吃尧鸡"
  }
,
  {
    src: "photos/up-20261227-181102-7033.jpg",
    title: "陈奕迅单车MV",
    date: "2026-12-27",
    category: "初三",
    people: "谢灏尧,余梓韩",
    desc: "初三开学第一天上午跟几个人来学习打扫卫生放学后拍的"
  }
,
  {
    src: "photos/up-20261227-181353-3068.jpg",
    title: "庄树庸最富有时期",
    date: "2026-12-27",
    category: "初二",
    people: "庄树庸",
    desc: ""
  }
,
  {
    src: "photos/up-20261227-181449-6391.jpg",
    title: "智人语录其中一页",
    date: "2026-12-27",
    category: "其他",
    people: "",
    desc: "全世界智人 联合起来！"
  }
,
  {
    src: "photos/up-20261227-181519-4868.jpg",
    title: "薛贺桐背影",
    date: "2026-12-27",
    category: "初二",
    people: "薛贺桐",
    desc: ""
  }
,
  {
    src: "photos/up-20261227-181854-7486.jpg",
    title: "12班中央领导视察市场价格",
    date: "2026-12-27",
    category: "初二",
    people: "薛贺桐,陈天熙",
    desc: "万象城觅食中查看价格"
  }
,
  {
    src: "photos/up-20261227-183937-8178.jpg",
    title: "微信收藏夹",
    date: "2026-12-27",
    category: "活动",
    people: "窑鸡",
    desc: "从微信收藏夹翻到的"
  }
,
  {
    src: "photos/up-20261227-183959-1588.jpg",
    title: "春游",
    date: "2026-12-27",
    category: "初一",
    people: "",
    desc: ""
  }
,
  {
    src: "photos/up-20261227-184704-7343.jpg",
    title: "大事年表",
    date: "2026-12-27",
    category: "初三",
    people: "",
    desc: ""
  }
,
  {
    src: "photos/up-20261227-184724-6908.jpg",
    title: "窑鸡制作",
    date: "2026-12-27",
    category: "初三",
    people: "",
    desc: ""
  }
,
  {
    src: "photos/up-20261227-185453-8777.jpg",
    title: "百中🐢头",
    date: "2026-12-27",
    category: "初二",
    people: "",
    desc: ""
  }
,
  {
    src: "photos/up-20261227-185459-2222.jpg",
    title: "陈隽天帅照",
    date: "2026-12-27",
    category: "初一",
    people: "陈隽天",
    desc: "春游"
  }
,
  {
    src: "photos/up-20261227-185548-7908.jpg",
    title: "初一春游鬼屋照片",
    date: "2026-12-27",
    category: "初一",
    people: "滚木",
    desc: "初一春游鬼屋里的假鬼"
  }
,
  {
    src: "photos/up-20261227-185611-6109.jpg",
    title: "成分复杂",
    date: "2026-12-27",
    category: "初一",
    people: "",
    desc: ""
  }
,
  {
    src: "photos/up-20261227-185718-3886.jpg",
    title: "黄子国美照",
    date: "2026-12-27",
    category: "初一",
    people: "黄子国",
    desc: "黄子国刚刚从初一春游的冰雪世界出来眼镜起雾"
  }
,
  {
    src: "photos/up-20261227-203046-6084.jpg",
    title: "意义不明的特写",
    date: "2026-12-27",
    category: "初二",
    people: "谢灏尧",
    desc: "灏尧生日"
  }
,
  {
    src: "photos/up-20261227-203205-3148.jpg",
    title: "林子楷帅照",
    date: "2026-12-27",
    category: "初三",
    people: "林子楷",
    desc: "周末偶遇林子楷"
  }
,
  {
    src: "photos/up-20261227-203256-3601.jpg",
    title: "经典照片",
    date: "2026-12-27",
    category: "初二",
    people: "庄树庸",
    desc: ""
  }
,
  {
    src: "photos/up-20261227-203345-9203.jpg",
    title: "打翻的可乐",
    date: "2026-12-27",
    category: "初二",
    people: "无人",
    desc: "天熙在林子楷家打翻了可乐"
  }
,
  {
    src: "photos/up-20261227-203454-1997.jpg",
    title: "不解释",
    date: "2026-12-27",
    category: "初二",
    people: "薛贺桐,谢灏尧",
    desc: "两个煞笔在林子楷床上转圈"
  }
,
  {
    src: "photos/up-20261227-214113-8628.jpg",
    title: "你们K哥刷抖音刷到窑鸡",
    date: "2026-12-27",
    category: "初三",
    people: "",
    desc: "这我得学学看了"
  }
,
  {
    src: "photos/up-20261228-120259-5894.jpg",
    title: "多媒体壁纸",
    date: "2026-12-28",
    category: "初三",
    people: "",
    desc: ""
  }
,
  {
    src: "photos/up-20261228-121452-6751.jpg",
    title: "张弛的左鞋",
    date: "2026-12-28",
    category: "初三",
    people: "",
    desc: ""
  }
,
  {
    src: "photos/up-20261228-121533-2395.jpg",
    title: "张弛的右鞋",
    date: "2026-12-28",
    category: "初三",
    people: "",
    desc: ""
  }
,
  {
    src: "photos/up-20261228-121638-7926.jpg",
    title: "栩腾的笔",
    date: "2026-12-28",
    category: "初三",
    people: "",
    desc: ""
  }
,
  {
    src: "photos/up-20261228-121704-7154.jpg",
    title: "庄树庸瘦长鬼影",
    date: "2026-12-28",
    category: "初三",
    people: "庄树庸（应该",
    desc: ""
  }
,
  {
    src: "photos/up-20261228-121738-2877.jpg",
    title: "庄树庸的钥匙",
    date: "2026-12-28",
    category: "初三",
    people: "滚木",
    desc: "庄树庸的各种钥匙"
  }
,
  {
    src: "photos/up-20261228-121831-6620.jpg",
    title: "余梓韩的鞋",
    date: "2026-12-28",
    category: "初三",
    people: "",
    desc: ""
  }
,
  {
    src: "photos/up-20261228-121851-6578.jpg",
    title: "叶俊阳的鞋",
    date: "2026-12-28",
    category: "初三",
    people: "",
    desc: ""
  }
,
  {
    src: "photos/up-20261228-122013-8229.jpg",
    title: "余梓韩的旧鞋",
    date: "2026-12-28",
    category: "初三",
    people: "",
    desc: ""
  }
,
  {
    src: "photos/up-20261228-200059-5144.jpg",
    title: "无题",
    date: "2026-12-28",
    category: "初一",
    people: "",
    desc: ""
  }
,
  {
    src: "photos/up-20261229-121616-5435.jpg",
    title: "j]",
    date: "2026-12-29",
    category: "初一",
    people: "",
    desc: ""
  }
,
  {
    src: "photos/up-20261229-203758-8187.jpg",
    title: "神本無相",
    date: "2026-12-29",
    category: "初二",
    people: "睡着的谢灏尧🤩",
    desc: ""
  }
,
  {
    src: "photos/up-20261229-203853-3838.jpg",
    title: "无题",
    date: "2026-12-29",
    category: "初二",
    people: "陈天熙,谢灏尧,薛贺桐,庄树庸",
    desc: ""
  }
,
  {
    src: "photos/up-20261229-203958-1884.jpg",
    title: "庄树庸帅照",
    date: "2026-12-29",
    category: "初二",
    people: "庄树庸",
    desc: ""
  }
,
  {
    src: "photos/up-20261229-204143-7561.jpg",
    title: "可乐",
    date: "2026-12-29",
    category: "其他",
    people: "谢灏尧,百事可乐",
    desc: ""
  }
,
  {
    src: "photos/up-20261229-204411-1578.jpg",
    title: "薛贺桐最扫时刻",
    date: "2026-12-29",
    category: "其他",
    people: "薛贺桐",
    desc: ""
  }
,
  {
    src: "photos/up-20261229-204439-4554.jpg",
    title: "口味王",
    date: "2026-12-29",
    category: "其他",
    people: "谢灏尧",
    desc: ""
  }
,
  {
    src: "photos/up-20261229-204545-8840.jpg",
    title: "无题",
    date: "2026-12-29",
    category: "其他",
    people: "谢灏尧",
    desc: ""
  }
,
  {
    src: "photos/up-20261229-204620-6889.jpg",
    title: "晚清牛肉面",
    date: "2026-12-29",
    category: "其他",
    people: "谢灏尧",
    desc: ""
  }
,
  {
    src: "photos/up-20261229-204735-9090.jpg",
    title: "无题",
    date: "2026-12-29",
    category: "其他",
    people: "谢灏尧",
    desc: ""
  }
,
  {
    src: "photos/up-20261229-204934-9315.jpg",
    title: "无题",
    date: "2026-12-29",
    category: "其他",
    people: "谢灏尧",
    desc: ""
  }
,
  {
    src: "photos/up-20261229-211535-1295.jpg",
    title: "滚木合照",
    date: "2026-12-29",
    category: "其他",
    people: "皮革 ok药丸 tv",
    desc: "不知道因为不是我拍的---云忠"
  }
,
  {
    src: "photos/up-20261231-121950-2918.jpg",
    title: "张弛的右鞋",
    date: "2026-12-31",
    category: "其他",
    people: "",
    desc: ""
  }
,
  {
    src: "photos/up-20261231-122029-6563.jpg",
    title: "元旦英语作业",
    date: "2026-12-31",
    category: "其他",
    people: "",
    desc: ""
  }
,
  {
    src: "photos/up-20261231-183706-9180.jpg",
    title: "无题",
    date: "2026-12-31",
    category: "初二",
    people: "庄树庸",
    desc: ""
  }
,
  {
    src: "photos/up-20261231-183729-4836.jpg",
    title: "尧鸡",
    date: "2026-12-31",
    category: "其他",
    people: "谢灏尧",
    desc: ""
  }
,
  {
    src: "photos/up-20261231-183814-9759.jpg",
    title: "ccb",
    date: "2026-12-31",
    category: "初二",
    people: "",
    desc: ""
  }
,
  {
    src: "photos/up-20261231-183833-7758.jpg",
    title: "无题",
    date: "2026-12-31",
    category: "初二",
    people: "",
    desc: ""
  }
,
  {
    src: "photos/up-20261231-195437-4697.jpg",
    title: "惊鸿一瞥/.",
    date: "2026-12-31",
    category: "初三",
    people: "yzh",
    desc: ""
  }
];
