const inputText = document.getElementById("input_text");
const activeList = document.getElementById("active_list");
const completedList = document.getElementById("completed_list");
const activeCount = document.getElementById("active_count");
const completedCount = document.getElementById("completed_count");
const itemsLeft = document.getElementById("items_left");

const bannerImg = document.getElementById("banner_img");

const clearCompletedBtn = document.getElementById("clear_completed_btn");

inputText.addEventListener("keydown", (e)=>{
    if (e.key=="Enter"){
        e.preventDefault();
        const text = inputText.value;
        if(!text){
            return null;
        }
        console.log("Task text: ",text);

        const li = document.createElement("li");
        li.classList.add("todo_item");
        li.draggable=true;
        li.innerHTML=`<button class="check_btn"></button>
        <span class="todo_text">${text}</span>`;


        activeList.appendChild(li);

        count();

        inputText.value="";


        fetch("/api/addTask",{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body: JSON.stringify({task:text})
        })

    }
})

function count(){
    const activeTotal = activeList.querySelectorAll("li").length;
    const completedTotal = completedList.querySelectorAll("li").length;

    activeCount.textContent = activeTotal;
    itemsLeft.textContent = `${activeTotal} items left`;

    if(completedCount){
        completedCount.textContent = completedTotal;
    }
}

completedList.addEventListener("click", (e) => {
    if (e.target.classList.contains("check_btn")){
        const checkBtn =e.target;
        const li = checkBtn.parentElement;
        checkBtn.classList.remove("checked");
        activeList.appendChild(li);
        count();

        const taskText = li.querySelector(".todo_text").innerText.trim();

        fetch("/api/updateTask",{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body: JSON.stringify({name:taskText, status:"active"})
        })
        
    }
})

activeList.addEventListener("click", (e) => {
    if (e.target.classList.contains("check_btn")){
        const checkBtn =e.target;
        const li = checkBtn.parentElement;
        checkBtn.classList.add("checked");
        completedList.appendChild(li);
        count();

        const taskText = li.querySelector(".todo_text").innerText.trim();

        fetch("/api/updateTask",{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body: JSON.stringify({name:taskText, status:"completed"})
        })
    }
})

clearCompletedBtn.addEventListener("click", ()=>{
    completedList.innerHTML="";
    count();

    fetch("/api/clearCompleted",{
        method:"POST"
    })
})

let draggedItem = null;

document.addEventListener("dragstart",(e)=>{
    if(e.target.classList.contains("todo_item")){
        draggedItem = e.target;
    }
})


activeList.addEventListener("dragover",(e)=>{
    e.preventDefault();
})
activeList.addEventListener("drop",()=>{
    if(draggedItem){
        activeList.appendChild(draggedItem);
        draggedItem.querySelector(".check_btn").classList.remove("checked");
        count();

        const taskText = draggedItem.querySelector(".todo_text").innerText.trim();

        fetch("/api/updateTask",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({name:taskText, status:"active"})
    })
    }
})


completedList.addEventListener("dragover",(e)=>{
     e.preventDefault();
})
completedList.addEventListener("drop",()=>{
    if(draggedItem){
        completedList.appendChild(draggedItem);
        draggedItem.querySelector(".check_btn").classList.add("checked");
        count();

        const taskText = draggedItem.querySelector(".todo_text").innerText.trim();

        fetch("/api/updateTask",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({name:taskText, status:"completed"})
    })
    }
})


async function loadTask(){
    const response = await fetch("/api/getTask").then((res)=>res.json());

    response.task.forEach((task)=>{

        const li = document.createElement("li");
        li.classList.add("todo_item");
        li.draggable=true;

        if (task.status=="completed"){
            li.innerHTML=`<button class="check_btn checked"></button>
            <span class="todo_text">${task.name}</span>`;
            completedList.appendChild(li);

        }else{
            li.innerHTML=`<button class="check_btn"></button>
            <span class="todo_text">${task.name}</span>`;
            activeList.appendChild(li);
        }
        // li.innerHTML=`<button class="check_btn"></button>
        // <span class="todo_text">${task.name}</span>`;


        // activeList.appendChild(li);
    })
    count();

}

loadTask();



const themeBtn = document.querySelector(".theme_btn");
const icon = document.querySelector("i");

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("light_theme");
    if (document.body.classList.contains("light_theme")) {
        bannerImg.src="./images/bg-desktop-light.jpg";
        themeBtn.innerHTML = `<i class="fa-solid fa-moon" style="color: rgb(9, 5, 5);"></i>`;
    } else {
        bannerImg.src="./images/bg-desktop-dark.jpg";
        themeBtn.innerHTML = `<i class="fa-solid fa-sun" style="color: rgb(9, 5, 5);"></i>`;
    }

    // icon.classList.toggle("fa-sun");
    // icon.classList.toggle("fa-moon");
})