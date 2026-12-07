//selecting items
const input = document.querySelector(".input-group input");
const listGroup = document.querySelector(".list-group");
const addBtn = document.querySelector(".add-btn");
const counter = document.querySelector(".counter");
const placeholder = document.getElementById('task-item1')

//setting focus to input on page load/reload
input.focus();

//  Retrieving tasks if any saved tasks
let tasks = JSON.parse(localStorage.getItem('tasks'))||[];
let count = tasks.length
counter.textContent = count //display counter as soon as page loads

// Displaying saved functions if any
displayTasks()

// Adding tasks
addBtn.addEventListener('click', addTask);
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
})



// Display task function
function displayTasks() {
  if (tasks.length !== 0) {
    if (placeholder) placeholder.remove()
    tasks.forEach((task) => {
      createTaskItem(task)
    })
  }
}

// Add task function
function addTask(){
  const taskText = input.value.trim();
  if(!taskText) return
  if (placeholder) placeholder.remove();
  count = tasks.push(taskText);
  saveTasks()
  counter.textContent = count;
  createTaskItem(taskText)
  console.log(tasks)
}

// Function to save tasks
function saveTasks(){
  localStorage.setItem('tasks', JSON.stringify(tasks))
}

// Function to delete task
function deleteTask(task){
  const index = tasks.indexOf(task);
  if (index !== -1) {
    tasks.splice(index, 1);
  }
  saveTasks()
  counter.textContent = tasks.length
  input.focus()
}

// Function to create task item
function createTaskItem(taskText) {
  const taskItem = document.createElement('label');
  taskItem.className = 'task-item'
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  const taskParagraph = document.createElement('p');
  taskParagraph.className = 'p'
  taskParagraph.textContent = taskText;
  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'delete-btn';
  deleteBtn.textContent = 'x';

  taskItem.appendChild(checkbox)
  taskItem.appendChild(taskParagraph)
  taskItem.appendChild(deleteBtn)
  listGroup.appendChild(taskItem)

  input.value = ' ';
  input.focus();
  // Deleting tasks
  deleteBtn.addEventListener('click', () => {
    deleteTask(taskText);
    taskItem.remove()
  })
}


//Themeing

//selecting items
const themeBtns = document.querySelectorAll('.theme-btn');
const body = document.body;

//load and apply theme
let theme = localStorage.getItem('theme') || 'default'; //getting the pre set theme from browser storage
applyTheme(theme); //passing the found theme to the apply theme function

//highlighting the correct button using the setActiveButton function
setActiveButton(theme);

//handling switching
themeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        theme = btn.dataset.theme

        //passing the dataset.theme of the selected button as parameter to applyTheme function
        applyTheme(theme);
        //passing the selected theme to the setActiveButton function
        setActiveButton(theme);
        //saving the selected theme to the local storage
        localStorage.setItem('theme', theme);
    });
});

//function to check if the theme passed as parameter is the default one or another, if default it removes theme and if another, it sets the selected theme
function applyTheme(theme) {
    if (theme === 'default') body.removeAttribute('data-theme');
    else body.setAttribute('data-theme', theme);
}

//function to loop over all theme buttons to add or remove css class 'active'
function setActiveButton(theme) {
    themeBtns.forEach(btn =>
        btn.classList.toggle('active', btn.dataset.theme === theme)
    );
}
