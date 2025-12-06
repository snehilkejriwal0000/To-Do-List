const input = document.getElementById('input-add');
const add = document.getElementById('add-btn');
const list = document.getElementById('task-list');
const delete_btn = document.querySelector('#delete-btn'); 
const ding = new Audio("ding.mp3");


let count=1;

add.addEventListener('click',function(){
    if(input.value.trim()===''){
        alert("Please enter a task");
        return;
    }
    const save = input.value;
    const createTask = document.createElement('LI')
     const left = document.createElement("div");
    left.classList.add("left");
      const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    
    checkbox.addEventListener("change", function () {
    if (checkbox.checked) {
        ding.play();
        createTask.classList.add("completed");
    } else {
        createTask.classList.remove("completed");
    }
    });

    const textSpan = document.createElement("span");
    textSpan.textContent = count + ") " + save;
    left.appendChild(textSpan);

    left.appendChild(checkbox);
    createTask.appendChild(left);



    const deleteBtn = document.createElement('button');
    deleteBtn.innerHTML = '<i class="fa-solid fa-trash"></i> Delete';
    deleteBtn.classList.add('delete');
    deleteBtn.addEventListener('click',function(){
        list.removeChild(createTask)
    })
    createTask.appendChild(deleteBtn);
    list.appendChild(createTask);
    count++;
    input.value='';
    
})


delete_btn.addEventListener('click',function(){
    list.innerHTML='';
})