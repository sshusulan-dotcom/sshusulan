/**
 * ====================================================
 * SISTANDAR KSB
 * Bootstrap
 * ====================================================
 */

function bootstrap(){

  initProperties();

  Logger.log("Bootstrap selesai.");

}function testConnection(){

  const master = SpreadsheetHelper.getMaster();

  Log.info(master.getName());

}