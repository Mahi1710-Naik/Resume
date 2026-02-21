// let count=0;

// function increment(){
//     count++;
//     document.getElementById("counter").innerHTML="counter="+count+";";
// }

// function decrement(){
//     count--;
//     document.getElementById("counter").innerHTML="counter="+count+";";
// }

// function reset(){
//     count=0;
//     document.getElementById("counter").innerHTML="counter="+count+";";
// }

function added(){
    var x=document.getElementById("ds");
    var y=x.value;
    var li=document.createElement("li");
    li.innerHTML=y
    var deleteBtn=document.createElement("delete")
    deleteBtn.onclick=function(){
        li.remove();

    }
li.appendChild(deleteBtn)
x.appendChild(li)
}