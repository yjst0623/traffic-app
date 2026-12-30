const CONFIG = {
  // ★ Google Cloud ConsoleでAPIキーを取得してここに貼る
  GOOGLE_MAPS_API_KEY: "AIzaSyAxHaHm6tnXFGw_A2P3KMdlJFleVCN3Z5g",

  // 起動時のデフォルト表示位置
  DEFAULT_CENTER: { lat: 35.45, lng: 139.3 },
  DEFAULT_ZOOM: 10,

  // 自動更新間隔（ミリ秒）: 600000 = 10分
  AUTO_REFRESH_INTERVAL: 600000,

  // 設定の版。変更したら index.html の APP_VERSION と config.js?v= も同じ値にする
  VERSION: "1230-3",

  // プリセットルート（ボタンで切り替え可能）
  ROUTES: [
    {
      name: "東名 全体",
      center: { lat: 35.2, lng: 139.0 },
      zoom: 9
    },
    {
      name: "首都高",
      center: { lat: 35.67, lng: 139.75 },
      zoom: 11
    },
    {
      name: "圏央道",
      center: { lat: 35.78, lng: 139.33 },
      zoom: 11,
      // 八王子JCT〜鶴ヶ島JCT（関越道）が画面に収まる範囲
      bounds: { south: 35.625, north: 35.945, west: 139.25, east: 139.41 }
    },
    {
      name: "東名〜圏央道",
      center: { lat: 35.38, lng: 139.18 },
      zoom: 10
    },
    {
      name: "関越道",
      center: { lat: 35.95, lng: 139.45 },
      zoom: 10
    }
  ],

  // IC/JCT ウェイポイント（地図上にマーカー表示）
  WAYPOINTS: [
    // ===== 東名高速 =====
    { type: "IC",  name: "東京",       lat: 35.6274, lng: 139.6262 },
    { type: "IC",  name: "横浜青葉",   lat: 35.5416, lng: 139.5382 },
    { type: "IC",  name: "横浜町田",   lat: 35.5081, lng: 139.4843 },
    { type: "JCT", name: "海老名",     lat: 35.4236, lng: 139.3757 },
    { type: "IC",  name: "厚木",       lat: 35.4240, lng: 139.3630 },
    { type: "IC",  name: "秦野中井",   lat: 35.3526, lng: 139.2352 },
    { type: "IC",  name: "大井松田",   lat: 35.3433, lng: 139.1566 },
    { type: "JCT", name: "御殿場",     lat: 35.2648, lng: 138.9121 },
    // ===== 新東名高速 =====
    { type: "JCT", name: "海老名南",   lat: 35.4095, lng: 139.3721 },
    { type: "IC",  name: "伊勢原大山", lat: 35.4162, lng: 139.2891 },
    { type: "IC",  name: "新秦野",     lat: 35.3855, lng: 139.1559 },
    // ===== 圏央道 =====
    { type: "IC",  name: "相模原愛川", lat: 35.5231, lng: 139.3539 },
    { type: "IC",  name: "相模原",     lat: 35.5814, lng: 139.2932 },
    { type: "JCT", name: "八王子",     lat: 35.6402, lng: 139.2549 },
    { type: "IC",  name: "日の出",     lat: 35.7361, lng: 139.2837 },
    { type: "IC",  name: "青梅",       lat: 35.7972, lng: 139.3229 },
    { type: "JCT", name: "鶴ヶ島",    lat: 35.9319, lng: 139.4075 },
    // ===== 中央自動車道 =====
    { type: "IC",  name: "高井戸",     lat: 35.6794, lng: 139.6091 },
    { type: "IC",  name: "調布",       lat: 35.6608, lng: 139.5338 },
    { type: "IC",  name: "国立府中",   lat: 35.6754, lng: 139.4424 },
    // ===== 首都高速 =====
    { type: "IC",  name: "用賀",       lat: 35.6266, lng: 139.6290 },
    { type: "JCT", name: "大橋",       lat: 35.6519, lng: 139.6872 },
    { type: "JCT", name: "西新宿",     lat: 35.6824, lng: 139.6883 },
    { type: "JCT", name: "熊野町",     lat: 35.7413, lng: 139.7073 },
    { type: "JCT", name: "板橋",       lat: 35.7501, lng: 139.7116 },
    { type: "JCT", name: "小菅",       lat: 35.7541, lng: 139.8187 },
    { type: "JCT", name: "江戸橋",     lat: 35.6834, lng: 139.7781 },
    { type: "JCT", name: "箱崎",       lat: 35.6814, lng: 139.7862 },
    { type: "JCT", name: "浜崎橋",     lat: 35.6529, lng: 139.7584 },
    { type: "JCT", name: "谷町",       lat: 35.6664, lng: 139.7390 },
    { type: "JCT", name: "三宅坂",     lat: 35.6810, lng: 139.7443 },
    { type: "JCT", name: "一ノ橋",     lat: 35.6560, lng: 139.7373 },
    { type: "IC",  name: "台場",       lat: 35.6349, lng: 139.7687 },
    { type: "JCT", name: "有明",       lat: 35.6306, lng: 139.7827 },
    { type: "JCT", name: "葛西",       lat: 35.6468, lng: 139.8504 },
    // ===== 関越自動車道 =====
    { type: "IC",  name: "練馬",       lat: 35.7547, lng: 139.6073 },
    { type: "IC",  name: "所沢",       lat: 35.8083, lng: 139.5304 },
    { type: "IC",  name: "川越",       lat: 35.8944, lng: 139.4583 },
    { type: "IC",  name: "東松山",     lat: 36.0271, lng: 139.3816 },
    { type: "IC",  name: "花園",       lat: 36.1240, lng: 139.2490 }
  ]
};
