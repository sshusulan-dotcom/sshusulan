/**
 * Repository SSH
 */

class SSHRepository extends RepositoryBase{

  constructor(){

    super(

      SpreadsheetHelper
        .getSheet(
          SpreadsheetHelper.getMaster(),
          CONFIG.SHEET.SSH
        )

    );

  }

}