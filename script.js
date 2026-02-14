const no=document.querySelector(".no")
const yes=document.querySelector(".yes")
let count=0

function ifno(){
   count++
   if(count===1){
    no.textContent="Think again😗"
   }
   
   if(count===2){
    no.textContent="Are you sure🤨"
   }
   if(count===3){
    no.textContent="I will be sad😭"
   }
   
   if(count===4){
    no.style.display="none"
    yes.classList.add("red")
   }
}