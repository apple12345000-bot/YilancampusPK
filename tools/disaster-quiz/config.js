/* 防災知識王：模組設定（修改這個檔案即可換主題）。
   題庫：questions.csv 優先，讀不到用 questions.js；主持人頁可上傳自訂 CSV（存瀏覽器）。 */
window.GAME_CONFIG={
  title:'防災知識王', icon:'🛡️',
  subtitle:'一個大螢幕・2–4 位選手・教師遙控的防災搶答遊戲',
  storageKey:'disasterquiz', publicUrl:'',
  labels:{lv1:'年級',lv2:'難度',cat:'類別'}, lv1Suffix:'年級',
  tierOrder:['基本','常識','進階','高級1','高級2'], stageSuffix:'競賽',
  csvUrl:'questions.csv',
  characters:['安安隊長','小水手','頭巾俠','探險家'],
  templateRows:[
    ['3年級','基本','地震','選擇','地震發生時，在教室裡第一步要做什麼？','趴下、掩護、穩住','衝出教室','跳窗','站在窗邊','趴下、掩護、穩住可保護頭部。'],
    ['3年級','基本','火災','是非','火災時可以搭電梯逃生。','✕','','','','火災時不能搭電梯，要走安全梯。']
  ]
};
