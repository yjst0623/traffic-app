const CONFIG = {
  // ★ Google Cloud ConsoleでAPIキーを取得してここに貼る
  GOOGLE_MAPS_API_KEY: "AIzaSyAxHaHm6tnXFGw_A2P3KMdlJFleVCN3Z5g",

  // 起動時のデフォルト表示位置
  DEFAULT_CENTER: { lat: 35.45, lng: 139.3 },
  DEFAULT_ZOOM: 10,

  // 自動更新間隔（ミリ秒）: 600000 = 10分
  AUTO_REFRESH_INTERVAL: 600000,

  // 設定の版。変更したら index.html の APP_VERSION と config.js?v= も同じ値にする
  VERSION: "1230-1",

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
    { type: "IC",  name: "東京",       lat: 35.5820, lng: 139.6668 },
    { type: "IC",  name: "横浜青葉",   lat: 35.5465, lng: 139.5452 },
    { type: "IC",  name: "横浜町田",   lat: 35.5140, lng: 139.4441 },
    { type: "JCT", name: "海老名",     lat: 35.4452, lng: 139.3913 },
    { type: "IC",  name: "厚木",       lat: 35.4390, lng: 139.3583 },
    { type: "IC",  name: "秦野中井",   lat: 35.3791, lng: 139.2305 },
    { type: "IC",  name: "大井松田",   lat: 35.3351, lng: 138.9956 },
    { type: "JCT", name: "御殿場",     lat: 35.3218, lng: 138.9326 },
    // ===== 新東名高速 =====
    { type: "JCT", name: "海老名南",   lat: 35.4190, lng: 139.3853 },
    { type: "IC",  name: "伊勢原大山", lat: 35.3914, lng: 139.2960 },
    { type: "IC",  name: "新秦野",     lat: 35.3614, lng: 139.1958 },
    // ===== 圏央道 =====
    { type: "IC",  name: "相模原愛川", lat: 35.5146, lng: 139.3476 },
    { type: "IC",  name: "相模原",     lat: 35.5531, lng: 139.3619 },
    { type: "JCT", name: "八王子",     lat: 35.6195, lng: 139.3286 },
    { type: "IC",  name: "日の出",     lat: 35.7281, lng: 139.2486 },
    { type: "IC",  name: "青梅",       lat: 35.7861, lng: 139.3097 },
    { type: "JCT", name: "鶴ヶ島",    lat: 35.9250, lng: 139.3900 },
    // ===== 中央自動車道 =====
    { type: "JCT", name: "高井戸",     lat: 35.6649, lng: 139.6024 },
    { type: "IC",  name: "調布",       lat: 35.6459, lng: 139.5596 },
    { type: "IC",  name: "国立府中",   lat: 35.6702, lng: 139.4685 },
    // ===== 首都高速 =====
    { type: "IC",  name: "用賀",       lat: 35.6185, lng: 139.6524 },
    { type: "JCT", name: "大橋",       lat: 35.6520, lng: 139.6901 },
    { type: "JCT", name: "西新宿",     lat: 35.6878, lng: 139.6956 },
    { type: "JCT", name: "熊野町",     lat: 35.7378, lng: 139.6980 },
    { type: "JCT", name: "板橋",       lat: 35.7502, lng: 139.6914 },
    { type: "JCT", name: "小菅",       lat: 35.7454, lng: 139.8042 },
    { type: "JCT", name: "江戸橋",     lat: 35.6862, lng: 139.7889 },
    { type: "JCT", name: "箱崎",       lat: 35.6826, lng: 139.7936 },
    { type: "JCT", name: "浜崎橋",     lat: 35.6497, lng: 139.7564 },
    { type: "JCT", name: "谷町",       lat: 35.6655, lng: 139.7186 },
    { type: "JCT", name: "三宅坂",     lat: 35.6838, lng: 139.7431 },
    { type: "JCT", name: "一ノ橋",     lat: 35.6463, lng: 139.7461 },
    { type: "JCT", name: "台場",       lat: 35.6293, lng: 139.7757 },
    { type: "JCT", name: "有明",       lat: 35.6257, lng: 139.7897 },
    { type: "JCT", name: "葛西",       lat: 35.6767, lng: 139.8681 },
    // ===== 関越自動車道 =====
    { type: "IC",  name: "練馬",       lat: 35.7570, lng: 139.6280 },
    { type: "IC",  name: "所沢",       lat: 35.8231, lng: 139.4673 },
    { type: "IC",  name: "川越",       lat: 35.9063, lng: 139.4483 },
    { type: "IC",  name: "東松山",     lat: 36.0520, lng: 139.3890 },
    { type: "IC",  name: "花園",       lat: 36.1480, lng: 139.1970 }
  ]
};
