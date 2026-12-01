const salary= 50000;
const car= true;
const isBcs= true;
if(salary>40000 ){
    console.log('you are rich');
}
else{
    console.log('you are poor');
}
if(salary>40000 && car===true){
    console.log('you are rich and you have a car');
}

if(salary>40000 || car===true && isBcs===true){
    console.log('you are rich and you have a car and you are bcs')}
    ;
    if(salary>4000 || car===true ){
        console.log('you are rich and you have a car and you are not bcs')}
        else{
            console.log('you are poor and you have no car and you are not bcs')
        }
        if(salary>40000 && car=== false && isBcs===true){
            console.log('you are rich and you have no car and you are bcs')}
            else{
                console.log('you are poor and you have no car and you are not bcs')
            }
///if(salarry>50000 && car)||isBCS{

if(20>30 ||(20==20 && 30===30) )
    const marks= 80;
if(marks>90){
    console.log('you are passed with A+');
}
else if(marks>70){
    console.log('you are passed with A');
}
else if(marks>60){
    console.log('you are passed with B');
}
else if(marks>0){
    console.log('you are failed');
}
const totolprice= 1000;;
if(totolprice>1000){
  const discount= totolprice*0.1;
  const  discoutnprice = totalprice/100 *discount;
  const payment= totalprice-discountprice;
  console.log('you have to pay',payment);
}
 else if(totolprice>500){
  const discount= totolprice*0.1;
  const  discoutnprice = totalprice/100 *discount;
  const payment= totalprice-discountprice;
  console.log('you have to pay',payment);
}
////nested if else
    const money= 1000;
    if(money>500){
        console.log('you are borolok');
        if(money>800){
           console.log('you are shera'); 
        }
        if(money>900){
            console.log('you wow');
        }
        else{
            console.log('you are not wow');
        }
    }
    else{
        console.log('you are chotolok');
        const isHungry= false;
        if(isHungry===true){
            console.log('you are hungry');
        }
    }
    /////not .js
    const isLogin = false;
    if(isLogin===true){
        console.log('you are logged in');
    }
    else{
        console.log('please log on');
    }//
    if(isLogin===false){
        console.log('login koro');
    }
    else{
        console.log('log out');
    }//
    if(isLogin!==true){
        console.log('you are logged in');
    }
    else{
        console.log('please log on');
    }
    if(!isLogin){
        console.log('you are logged in');
    }
    else{
        console.log('please log on');
    }
    const number= -10;
    if(!!number){//ekabr dile ekabr kaj duiba kaj dile kaj abar thik
        console.log('number is positive');
    }

  