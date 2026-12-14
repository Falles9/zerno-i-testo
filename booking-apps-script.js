function doPost(e) {
var d={};
try{d=JSON.parse(e.postData.contents)}catch(err){}
MailApp.sendEmail("foryou5090x2d@gmail.com","Бронь: "+(d.name||"-")+", "+(d.time||"-"),"Имя: "+(d.name||"-")+"\nТелефон: "+(d.phone||"-")+"\nГостей: "+(d.guests||"-")+"\nВремя: "+(d.time||"-"));
return ContentService.createTextOutput("ok");
}
