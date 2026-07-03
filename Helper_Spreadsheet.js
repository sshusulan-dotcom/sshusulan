/**
 * ============================================================
 * SISTANDAR KSB
 * Helper Spreadsheet
 * ============================================================
 */

const SpreadsheetHelper = (() => {

  function openByProperty(propertyName) {

    const id = getProperty(propertyName);

    if (!id) {
      throw new Error("Property '" + propertyName + "' belum diatur.");
    }

    return SpreadsheetApp.openById(id);

  }

  function getMaster() {
    return openByProperty("MASTER_DB");
  }

  function getTransaction() {
    return openByProperty("TRANSACTION_DB");
  }

  function getSystem() {
    return openByProperty("SYSTEM_DB");
  }

  function getSheet(database, sheetName) {

    const ss = database.getSheetByName(sheetName);

    if (!ss) {
      throw new Error("Sheet '" + sheetName + "' tidak ditemukan.");
    }

    return ss;

  }

  return {

    getMaster,

    getTransaction,

    getSystem,

    getSheet

  };

})();