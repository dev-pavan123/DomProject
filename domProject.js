


let colorbox = document.querySelector(".colorbox");
 let btn = document.querySelectorAll(".btn");
 btn.forEach(function(button){
 button.addEventListener("click", function(){
// colorChange();
       colorbox.style.backgroundColor = this.id;
 });

 });

//  function colorChange(){
//     let red = document.querySelector("#red");
//     red.style.backgroundColor = "red";
//      let green = document.querySelector("#green");
//       let yellow = document.querySelector("#yellow");
//        let blue = document.querySelector("#blue");
//  }
     
 let inp = document.querySelector("#inp");
 let h1 = document.querySelector("#h1");
  
 inp.addEventListener("input", function(){
 h1.innerText = this.value;  // .value input box k andar k value ko store karta hai.

 });

 // dark mode 

 let mode = document.querySelector("#mo");
  let box = document.querySelector(".box");
  
 mode.addEventListener("click", function(){
     
     if(box.style.backgroundColor ===  "blue"){
        box.style.backgroundColor = "white";
        mode.innerText = "light mode";
    }
    else{
        box.style.backgroundColor = "blue";
        mode.innerText = "dark mode";
    }  
 });


 let count = document.querySelector(".countt");
 let add = 0;
 count.addEventListener("click", function(){
    add++;
    this.innerText = "Click Me : "+ add;
    

 });

 // reset button 
 let reset = document.querySelector("#reset");
 reset.addEventListener("click", function(){
   box.style.backgroundColor = "#201224";

   colorbox.style.backgroundColor ="bisque";

   h1.innerText ="Welcome!";

   add =0;





 });

 

//  let btn = document.querySelector("button");
//  let inp = document.querySelector("input");
//  let ul = document.querySelector("ul");

//  btn.addEventListener("click", function(){

//     let lis = document.createElement("li");

//     let delbt = document.createElement("button");
//     delbt.innerText = "delete";
//     delbt.classList.add("delete");




//     lis.innerText = inp.value;
//     lis.appendChild(delbt);  // agar yhi code[lis.innerText = inp.value;] iske upar rahega to kaam nhi akrega 

    
//     ul.appendChild(lis);
//     inp.value = "";

 



   
//  });

// ul.addEventListener("click", function(event){
//    if(event.target.nodeName == "BUTTON"){
//       let rem = event.target.parentElement;
//       rem.remove();
//    }

// })

// // let sb = document.querySelectorAll(".delete");
// //   for( let btn of sb){
// //    btn.addEventListener("click", function(){
// //       let par = this.parentElement;
// //       par.remove();
// //    });
// //   }



