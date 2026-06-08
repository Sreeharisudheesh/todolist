let tasks= JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
  localStorage.setItem("tasks",JSON.stringify(tasks));
}

function addTaskToPage(task){
  let li = document.createElement("li")
  li.textContent=task;
  let deleteBtn= document.createElement("button");
  deleteBtn.textContent="delete"
  deleteBtn.addEventListener("click",function(){
    tasks=tasks.filter(t=>t !==task);
    saveTasks();
    li.remove();
  });
  li.appendChild(deleteBtn);
  document.getElementById("taskList").appendChild(li);
}

tasks.forEach(task=>addTaskToPage(task));

document.getElementById("addBtn").addEventListener("click",function(){
  let task=document.getElementById("taskInput").value;
  if (task==="") return;
  tasks.push(task);
  saveTasks();
  addTaskToPage(task);
  document.getElementById("taskInput").value= "";
});

