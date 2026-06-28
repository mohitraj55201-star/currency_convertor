const BASE_URL =
  "https://open.er-api.com/v6/latest/";
  let btn=document.querySelector("form button");
  let fromCurr=document.querySelector(".from select");
  let toCurr=document.querySelector(".to select");
  let dropdowns=document.querySelectorAll(".dropdown select");
  let msg=document.querySelector(".msg");
  for(let select of dropdowns){
    for(currCode in countryList){
      let newOption=document.createElement("option");
      newOption.innerText=currCode;
      newOption.value=currCode;
      select.append(newOption);
      if(select.name==="from" && currCode==="USD"){
        newOption.selected="selected";
      }
      else if(select.name==="to" && currCode==="INR"){
        newOption.selected="selected";
      }
  }
   select.addEventListener("change",function(){
    updateFlag(select);
   });
  }
  const updateFlag=function(element){
       let currCode=element.value;
       let countryCode=countryList[currCode];
       let newsrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
       let img=element.parentElement.querySelector("img");
       img.src=newsrc;
  }

  btn.addEventListener("click",async function(e){
    e.preventDefault();
    let amount=document.querySelector(".amount input");
    let amtVal=amount.value;
    if(amtVal==="" || amtVal<1){
        amtVal=1;
        amount.value="1";
    }
   const url=`${BASE_URL}${fromCurr.value}`;
    let response=await fetch(url);
    let data=await response.json();
    let rate=data.rates[toCurr.value];
    let finalAmount=rate*amtVal;
    msg.innerText=`${amtVal} ${fromCurr.value}= ${finalAmount} ${toCurr.value}`;
  });