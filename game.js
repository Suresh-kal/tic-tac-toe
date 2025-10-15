let resetbutton=document.querySelector("#rest-button");
let boxes = document.querySelectorAll(".box");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turno=true;
const winPatterns = [ 
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const message=(winner)=>{
    msgContainer.classList.remove("hide");
    msg.innerHTML=`winner is ${winner}`;
    
    
    disabledbox();
}
const disabledbox=()=>{
    for(let box of boxes){
        box.disabled = true;
    }

}
const enabledbox=()=>{
     for(let box of boxes){
        box.disabled = false
        box.innerText="";
        msg.innerHTML="";
    }
}
const resetbtn=()=>{
    turno=true;
    enabledbox();
};


boxes.forEach((box) => {
    box.addEventListener("click",() =>{
        console.log("clicked");
        if(turno===true){
            box.innerText="O";
            turno=false;
        }else{
            box.innerText="X";
            turno=true;
        }
        box.disabled = true;
        checkwinner();
        
    })
})

const checkwinner=()=>{
    for (let pattern of winPatterns){
        let pos1val=boxes[pattern[0]].innerText;
        let pos2val=boxes[pattern[1]].innerText;
        let pos3val=boxes[pattern[2]].innerText;

        if(pos1val!=""&&pos2val!=""&&pos3val!=""){
            if(pos1val===pos2val&&pos2val===pos3val){
                
                console.log("winner",pos1val);
                
                message(pos1val[0]);
                
                
                

            }
        }
    }
};

resetbutton.addEventListener("click",resetbtn);