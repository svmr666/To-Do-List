function addTask() {
  let taskListEl = document.getElementById("taskList");
  let inputEl = document.getElementById("textInput");

  let li = document.createElement("li");
  li.innerText = inputEl.value;

  li.onclick = () => li.remove();

  taskListEl.appendChild(li);
  inputEl.value = "";
}

function lightMode() {
  let bodyEl = document.body;
  bodyEl.classList.toggle("body2");
  let ContainerEl = document.getElementById("Container");
  ContainerEl.classList.toggle("light-text");
  let btnEl = document.getElementById("addBtn");
  btnEl.classList.toggle("light-text2");
  let input2 = document.getElementById("textInput");
  input2.classList.toggle("light-text3");
  let container = document.querySelector(".task-input-container");
  container.classList.toggle("light-mode-active");
  let img = document.querySelector(".mode-img");

  if (img.getAttribute("src") === "night-mode.png") {
    img.setAttribute("src", "day-mode.png");
  } else {
    img.setAttribute("src", "night-mode.png");
  }
}
