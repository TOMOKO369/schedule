function doPost(e) {
  try {
    // 送信されたJSONデータをパース
    const data = JSON.parse(e.postData.contents);
    
    // スプレッドシートのIDを指定
    const SPREADSHEET_ID = '1z4WLh3zdlV1iHL0XC_rzO9T8KEq-fXv3LgbI0ose7G0';
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    
    // GID (1355881547) から対象のシートを探す
    const TARGET_GID = 1355881547;
    const sheets = ss.getSheets();
    let sheet = null;
    
    for (let i = 0; i < sheets.length; i++) {
      if (sheets[i].getSheetId() === TARGET_GID) {
        sheet = sheets[i];
        break;
      }
    }
    
    // シートが見つからない場合はエラー
    if (!sheet) {
      return ContentService.createTextOutput("Error: Sheet not found");
    }

    // --- データの更新処理 ---
    // 既存のデータをクリア（1行目のヘッダーは残す）
    const lastRow = sheet.getLastRow();
    if (lastRow > 1) {
      // 2行目から最終行までのA列〜C列をクリア
      sheet.getRange(2, 1, lastRow - 1, 3).clearContent();
    }
    
    // 新しいデータを書き込む配列を作成
    const newValues = [];
    if (data.rows && data.rows.length > 0) {
      data.rows.forEach(row => {
        newValues.push([
          row.date || '',
          row.content || '',
          row.checked ? '✅' : ''
        ]);
      });
      
      // 一括でスプレッドシートに書き込み
      sheet.getRange(2, 1, newValues.length, 3).setValues(newValues);
    }
    
    // 成功のレスポンスを返す
    return ContentService.createTextOutput("Success");
    
  } catch (error) {
    // エラー時のレスポンス
    return ContentService.createTextOutput("Error: " + error.toString());
  }
}

// GETリクエストへの対応（ブラウザでURLを開いた時の確認用）
function doGet(e) {
  return ContentService.createTextOutput("TodoスケジュールのバックエンドAPIは正常に稼働しています。");
}
