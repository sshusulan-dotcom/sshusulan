/**
 * ===================================================
 * SISTANDAR KSB
 * Menu
 * ===================================================
 */

function onOpen() {

  SpreadsheetApp.getUi()

    .createMenu("SISTANDAR KSB")

    .addItem("Bootstrap", "bootstrap")

    .addSeparator()

    .addItem("Dashboard", "openDashboard")

    .addSeparator()

    .addItem("Import SSH", "importSSH")

    .addItem("Import HSPK", "importHSPK")

    .addItem("Import ASB", "importASB")

    .addItem("Import SBU", "importSBU")

    .addToUi();

}