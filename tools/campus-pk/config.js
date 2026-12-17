/* 校園 PK 賽：模組設定（跨班／跨校連線對戰版）。
   選手登錄學校／班級／姓名（座號選填）；成績存主持人瀏覽器本機紀錄，可匯出 CSV 彙整。
   schools 可預先列出參賽學校供點選（留空＝學生自行輸入）。 */
window.GAME_CONFIG={
  title:'校園 PK 賽', icon:'🏆',
  subtitle:'各班連線對戰・登錄學校／班級／姓名・成績存本機可匯出 CSV',
  storageKey:'campuspk', publicUrl:'',
  labels:{lv1:'組別',lv2:'形式',cat:'災害類型'}, lv1Suffix:'',
  tierOrder:['是非題','選擇題'], stageSuffix:'PK',
  csvUrl:'questions.csv', defaultN:15, seatMode:true, pkMode:true, defaultMode:'class',
  credit:{text:'',logo:''}, iconImg:'',
  maxPlayers:30, examPoints:{'是非題':10,'選擇題':4}, defaultLimit:20,
  schools:[], pkMinPeople:1,
  theme:{bg:'#0b1730',bg2:'#12264a',card:'#193360',line:'#2e4d80',acc:'#f26a1b',ok:'#4fae5b',mute:'#a9b8d6',deep:'#08122a',glow:'#1c3d78',st1:'#f26a1b',st2:'#f5a03a',stx:'#2a1203',on:'#2f6b3a',joinbg:'#183a70',joinbd:'#6fa0ee',okbg:'#15361f'},
  characters:['安安隊長','小水手','頭巾俠','探險家'],
  templateRows:[
    ['國小高年級','是非題','火災','是非','在家煮東西時，即使暫時離開，也應確實做到「人離火熄」。','○','','','','煮食時無人看顧是住宅火災的常見原因。'],
    ['國中組','選擇題','地震','選擇','地震發生時在室內，應先做什麼？','趴下、掩護、穩住','跑到陽台','站在窗邊','到處跑','保護頭頸是第一步。']
  ]
};
