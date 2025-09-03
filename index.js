let hour = 10;

function time(hour){
if (hour >= 6 && hour < 12){
  return 'Good morning';
}else if(hour >=12 && hour < 18){
  return'Good afternoon' ; 
}else
  return 'Good evening' ;
}
console.log(time(5));