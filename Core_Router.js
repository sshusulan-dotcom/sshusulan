/**
 * ============================================================
 * SISTANDAR KSB
 * Router
 * ============================================================
 */

const Router = {

  render(page, data = {}) {

    const template = HtmlService.createTemplateFromFile(page);

    Object.keys(data).forEach(key => {
      template[key] = data[key];
    });

    return template.evaluate()
      .setTitle(getProperty("APP_NAME"))
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);

  },

  include(filename) {

    return HtmlService
      .createHtmlOutputFromFile(filename)
      .getContent();

  }

};