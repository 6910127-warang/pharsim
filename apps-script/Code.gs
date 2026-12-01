// Setup: Google Sheet -> Extensions -> Apps Script -> paste this file.
// 1) Run setupDashboard() once. 2) Deploy -> New deployment -> Web app
//    (Execute as: Me, Who has access: Anyone). 3) Put the /exec URL in src/config.js.

const RESPONSES = 'Responses';
const LATEST = 'Latest';
const DASHBOARD = 'Dashboard';

const HEADERS = [
  'timestamp', 'playerId', 'day', 'shift', 'category', 'eventId', 'eventTitle', 'choiceId', 'result',
  'academicKnowledge', 'attentiveness', 'communication', 'professionalism', 'confidence',
  'preceptor', 'nurseTeam', 'patients',
];

const COMPETENCIES = [
  ['ความรู้ทางวิชาการ', 'J'],
  ['ความละเอียดรอบคอบ', 'K'],
  ['ทักษะการสื่อสาร', 'L'],
  ['ความเป็นวิชาชีพและจริยธรรม', 'M'],
  ['ความมั่นใจในการปฏิบัติงาน', 'N'],
];

function clean(value, max) {
  const s = String(value ?? '').slice(0, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function num(value) {
  const n = Number(value);
  return isFinite(n) ? Math.max(0, Math.min(100, n)) : '';
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const s = d.stats || {};
    const r = d.relationships || {};

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(RESPONSES) || ss.insertSheet(RESPONSES);
    if (sh.getLastRow() === 0) sh.appendRow(HEADERS);

    sh.appendRow([
      new Date(),
      clean(d.playerId, 16),
      num(d.day),
      clean(d.shift, 10),
      clean(d.category, 20),
      clean(d.eventId, 60),
      clean(d.eventTitle, 120),
      clean(d.choiceId, 60),
      clean(d.result, 10),
      num(s.academicKnowledge), num(s.attentiveness), num(s.communication),
      num(s.professionalism), num(s.confidence),
      num(r.preceptor), num(r.nurseTeam), num(r.patients),
    ]);
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput('ok');
}

function setupDashboard() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  const responses = ss.getSheetByName(RESPONSES) || ss.insertSheet(RESPONSES);
  if (responses.getLastRow() === 0) responses.appendRow(HEADERS);
  responses.setFrozenRows(1);

  let latest = ss.getSheetByName(LATEST);
  if (latest) latest.clear(); else latest = ss.insertSheet(LATEST);
  latest.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  latest.getRange('A2').setFormula(
    "=IFERROR(SORTN(SORT(" + RESPONSES + "!A2:Q,1,FALSE),9^9,2,2,TRUE),)"
  );

  let dash = ss.getSheetByName(DASHBOARD);
  if (dash) { dash.getCharts().forEach(function (c) { dash.removeChart(c); }); dash.clear(); }
  else dash = ss.insertSheet(DASHBOARD, 0);

  dash.getRange('A1').setValue('Dashboard ภาพรวมการฝึกงานเภสัชกรรม (อัปเดตอัตโนมัติ)')
    .setFontSize(16).setFontWeight('bold');

  dash.getRange('A3:B5').setValues([
    ['จำนวนผู้เล่น', '=COUNTA(' + LATEST + '!B2:B)'],
    ['จำนวนการตัดสินใจทั้งหมด', '=COUNTA(' + RESPONSES + '!B2:B)'],
    ['อัตราตอบถูกรวม', '=IFERROR(COUNTIF(' + RESPONSES + '!I2:I,"correct")/COUNTA(' + RESPONSES + '!I2:I),0)'],
  ]);
  dash.getRange('B5').setNumberFormat('0%');
  dash.getRange('A3:A5').setFontWeight('bold');

  dash.getRange('A7:B7').setValues([['สมรรถนะ', 'ค่าเฉลี่ย (เต็ม 100)']]).setFontWeight('bold');
  COMPETENCIES.forEach(function (c, i) {
    const row = 8 + i;
    dash.getRange(row, 1).setValue(c[0]);
    dash.getRange(row, 2).setFormula('=IFERROR(AVERAGE(' + LATEST + '!' + c[1] + '2:' + c[1] + '),0)')
      .setNumberFormat('0.0');
  });

  dash.getRange('A15').setValue('เหตุการณ์ที่ตอบผิดบ่อยที่สุด').setFontWeight('bold');
  dash.getRange('A16').setFormula(
    '=IFERROR(QUERY({' + RESPONSES + '!G2:G, ARRAYFORMULA(IF(' + RESPONSES + '!I2:I="wrong",1,0))},' +
    '"select Col1, count(Col1), sum(Col2) where Col1 is not null group by Col1 order by sum(Col2) desc ' +
    "label Col1 'เหตุการณ์', count(Col1) 'ตอบทั้งหมด', sum(Col2) 'ตอบผิด'\",1),)"
  );

  dash.setColumnWidth(1, 300);
  dash.setColumnWidth(2, 140);
  dash.setColumnWidth(3, 100);

  dash.insertChart(
    dash.newChart()
      .setChartType(Charts.ChartType.BAR)
      .addRange(dash.getRange('A7:B12'))
      .setNumHeaders(1)
      .setOption('title', 'ค่าเฉลี่ยสมรรถนะของนักศึกษา')
      .setOption('legend', { position: 'none' })
      .setOption('hAxis', { viewWindow: { min: 0, max: 100 } })
      .setPosition(4, 4, 0, 0)
      .build()
  );
}
