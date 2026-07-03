function openDashboard(){

  const url = ScriptApp.getService().getUrl();

  const html = HtmlService.createHtmlOutput(
      '<script>window.open("' + url + '","_blank");google.script.host.close();</script>'
  );

  SpreadsheetApp.getUi().showModalDialog(html,"Dashboard");

}