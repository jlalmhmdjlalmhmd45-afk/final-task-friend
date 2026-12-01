function addTask() {
  let input = document.getElementById("taskInput");
  let taskText = input.value.trim();
  if (taskText === "") {
    alert("اكتبي المهمة الأول!");
    return;
  }
  let li = document.createElement("li");
  li.textContent = taskText;
  li.onclick = function() {
    li.remove();
    updateCount();
  };
  document.getElementById("taskList").appendChild(li);
  input.value = "";
  updateCount();
}
function updateCount() {
  let count = document.querySelectorAll("#taskList li").length;
  document.getElementById("count").textContent = "عدد المهام: " + count;
}
function clearAll() {
  document.getElementById("taskList").innerHTML = "";
  updateCount();
}
