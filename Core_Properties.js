/**
 * ============================================================
 * SISTANDAR KSB
 * Core Properties
 * Menyimpan seluruh konfigurasi aplikasi
 * ============================================================
 */

const APP_PROPERTIES = PropertiesService.getScriptProperties();

/**
 * Inisialisasi konfigurasi aplikasi
 */
function initProperties() {

  const data = {

    APP_NAME: "SISTANDAR KSB",

    VERSION: "1.0.0",

    TAHUN: "2026",

    MASTER_DB: "1ITM9KARErnO7N9C6yMqWxCd5oOLnqkrUGfCWUV5ob78",

    TRANSACTION_DB: "",

    SYSTEM_DB: "",

    TIMEZONE: "Asia/Makassar"

  };

  APP_PROPERTIES.setProperties(data);

  Logger.log("Properties berhasil dibuat.");

}


/**
 * Mengambil Property
 */
function getProperty(key){

  return APP_PROPERTIES.getProperty(key);

}


/**
 * Mengubah Property
 */
function setProperty(key,value){

  APP_PROPERTIES.setProperty(key,value);

}
function checkProperty(){

  Logger.log(getProperty("MASTER_DB"));

}