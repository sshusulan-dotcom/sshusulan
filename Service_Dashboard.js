const DashboardService={

getStatistic(){

const master=SpreadsheetHelper.getMaster();

return{

ssh:
SpreadsheetHelper
.getSheet(master,"SSH")
.getLastRow()-1,

hspk:
SpreadsheetHelper
.getSheet(master,"HSPK")
.getLastRow()-1,

asb:
SpreadsheetHelper
.getSheet(master,"ASB")
.getLastRow()-1,

sbu:
SpreadsheetHelper
.getSheet(master,"SBU")
.getLastRow()-1

};

}

};