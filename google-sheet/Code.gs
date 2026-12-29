/** @OnlyCurrentDoc */
// Nhận thông tin khách từ website, ghi vào Google Sheet và báo qua email.
// Cách cài: xem HUONG-DAN.md cùng thư mục.
const NOTIFY_EMAIL = 'phamthuong.hr@gmail.com';
const SHEET_NAME = 'Khách hàng';
const HEADERS = ['Thời gian', 'Họ và tên', 'Số điện thoại', 'Email', 'Công ty', 'Dịch vụ quan tâm', 'Nhu cầu', 'Trang gửi', 'Trạng thái', 'Người chăm sóc', 'Ghi chú'];
const STATUSES = ['Mới', 'Đã liên hệ', 'Đang trao đổi', 'Đã chốt', 'Không phù hợp'];

// Chạy một lần khi cài đặt.
function setup() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  book.setSpreadsheetTimeZone('Asia/Ho_Chi_Minh');
  let sheet = book.getSheetByName(SHEET_NAME);
  if (!sheet) {
    const first = book.getSheets()[0];
    sheet = first.getLastRow() === 0 ? first.setName(SHEET_NAME) : book.insertSheet(SHEET_NAME);
  }
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold').setBackground('#12284c').setFontColor('#ffffff');
  sheet.setFrozenRows(1);
  sheet.getRange('A2:A').setNumberFormat('dd/MM/yyyy HH:mm');
  sheet.getRange('A2:K').setWrap(true).setVerticalAlignment('top');
  sheet.setColumnWidths(1, HEADERS.length, 160);
  sheet.setColumnWidth(7, 320);
  const rule = SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).build();
  sheet.getRange('I2:I').setDataValidation(rule);
  MailApp.sendEmail(NOTIFY_EMAIL, 'Form website đã nối với Google Sheet', 'Từ giờ khách điền form trên website, chị sẽ nhận email như thế này.\n\nBảng khách hàng: ' + book.getUrl());
}

function doPost(e) {
  try {
    const lead = clean(JSON.parse(e.postData.contents));
    if (lead.website) return reply(true); // ô bẫy: chỉ máy gửi thư rác mới điền
    if (!lead.name || !lead.consent || !/^\+?[0-9 .\-]{9,19}$/.test(lead.phone) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) return reply(false);

    const book = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = book.getSheetByName(SHEET_NAME);
    const lock = LockService.getScriptLock();
    lock.waitLock(20000);
    let row;
    try {
      row = sheet.getLastRow() + 1;
      const texts = [lead.name, lead.phone, lead.email, lead.company, lead.service, lead.need, lead.page].map(asText);
      sheet.getRange(row, 1, 1, HEADERS.length).setValues([[new Date(), ...texts, STATUSES[0], '', '']]);
      SpreadsheetApp.flush();
    } finally {
      lock.releaseLock();
    }

    // Đã ghi xong. Nếu email lỗi thì ghi chú vào dòng đó, khách vẫn được báo thành công.
    try {
      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        replyTo: lead.email,
        subject: 'Khách mới từ website: ' + lead.name + (lead.company ? ' (' + lead.company + ')' : ''),
        body: [
          'Họ và tên: ' + lead.name,
          'Số điện thoại: ' + lead.phone,
          'Email: ' + lead.email,
          'Công ty: ' + (lead.company || 'Chưa điền'),
          'Dịch vụ quan tâm: ' + lead.service,
          'Nhu cầu: ' + (lead.need || 'Chưa điền'),
          '',
          'Bảng khách hàng: ' + book.getUrl(),
        ].join('\n'),
      });
    } catch (mailError) {
      console.error(mailError);
      sheet.getRange(row, HEADERS.length).setValue('Chưa gửi được email báo');
    }
    return reply(true);
  } catch (error) {
    console.error(error);
    return reply(false);
  }
}

function clean(data) {
  const limits = { name: 100, phone: 20, email: 150, company: 150, service: 150, need: 2000, page: 200, website: 200, consent: 10 };
  const out = {};
  Object.keys(limits).forEach((key) => {
    let value = String(data[key] == null ? '' : data[key]).trim().slice(0, limits[key]);
    if (key !== 'need') value = value.replace(/\s+/g, ' ');
    out[key] = value;
  });
  return out;
}

// Dấu nháy đầu giữ nguyên số 0 của điện thoại và không cho nội dung khách gửi chạy thành công thức.
function asText(value) {
  return value ? "'" + value : '';
}

function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
}
