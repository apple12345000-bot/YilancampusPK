/* 知識王搶答（自訂題庫版）：改這個檔案＋questions.csv 就能換主題。
   教師也可在主持人頁「題庫管理」上傳 CSV／匯出範本，題庫會存在瀏覽器。 */
window.GAME_CONFIG={
  title:'知識王搶答', icon:'🎓',
  subtitle:'一個大螢幕・2–4 位選手・教師遙控的搶答遊戲',
  stageSuffix:'競賽', theme:{},
  characters:['安安隊長','小水手','頭巾俠','探險家'],
  labels:{lv1:'年級',lv2:'難度',cat:'類別'}, lv1Suffix:'年級', tierOrder:[],
  storageKey:'quizmod', publicUrl:'',
  csvUrl:'questions.csv',
  pointsBase:100, pointsSpeed:50, defaultN:20, defaultLimit:20
};
