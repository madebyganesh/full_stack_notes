let list=[];

function add(){
let text=document.getElementById("task").value.trim();

if(text===""){
    alert("please enter the task first");

}

else if (text.length<7){
    alert("task must be at least 7 characters long");
}
else{
    if(list.includes(text)){
    alert("task already exists");
        }
    
    else{
        list.push(text);
        let li=document.createElement("li");
        let button=document.createElement("button");
        button.textContent="delete";
        li.textContent=text;


        // delete button functionality
        button.onclick=function(){
            let index = list.indexOf(text);

    if (index !== -1) {
        list.splice(index, 1);
    }

    li.remove();}
    

        let tasklist=document.getElementById("tasklist");
        tasklist.appendChild(li);
        li.appendChild(button);
        }
    }

    document.getElementById("task").value="";

}

function deleteAllTask(){
    list=[];
    document.getElementById("tasklist").innerHTML="";
}






