function dashboard(){

return Router.render(
"Dashboard",
DashboardService.getStatistic()
);

}