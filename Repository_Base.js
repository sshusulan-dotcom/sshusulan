/**
 * Base Repository
 */

class RepositoryBase {

  constructor(sheet){

    this.sheet = sheet;

  }

  getAll(){

    return this.sheet
      .getDataRange()
      .getValues();

  }

  insert(row){

    this.sheet.appendRow(row);

  }

}