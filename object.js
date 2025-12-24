
const token = localStorage.getItem("token");

if (!token) {
  window.location.href = "./index.html";
}

const taskInput = document.querySelector('.addTask input');
const addTaskBtn = document.querySelector('.addTask button');
const taskBody = document.querySelector('.taskBody');
const taskBox = document.querySelector('.task');

const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');


// add new tasks function
addTaskBtn.addEventListener('click', () => {
  const task = {
    title: null,
    isCompleted: false,
    addTask() {
      let taskTag = `
        <div class="task">
          <p>${this.title}</p>
          <div class="delete">X</div>
        </div>
      `;
      taskBody.innerHTML += taskTag;
    }
  };

  if(taskInput.value !== "") {
    task.title = taskInput.value;
    storedTasks.push(task);
    task.addTask();
    taskBody.style.backgroundColor = '#F7B2AD';
    taskInput.value = "";
    localStorage.setItem('tasks', JSON.stringify(storedTasks));
  };
});


// show all the created tasks
function showTasks() {
  storedTasks.forEach(task => {
    let taskTag = `
      <div class="task">
        <p>${task.title}</p>
        <div class="delete">X</div>
      </div>
    `;
    taskBody.innerHTML += taskTag;
    taskBody.style.backgroundColor = '#F7B2AD';
  });
}
showTasks();


function showCompletedTask() {
  document.querySelectorAll('.task p').forEach((task, index) => {
    if (storedTasks[index].isCompleted === true) {
      task.style.textDecoration = 'line-through';
    } else {
      task.style.textDecoration = 'none';
    };
  });
};
showCompletedTask();


taskBody.addEventListener('click', (e) => {

  // delete tasks function
  if (e.target.matches('.task div')) {
    let index = storedTasks.findIndex(task => task.title === e.target.previousElementSibling.textContent);
    if (index == 0 && storedTasks.length == 1) {
      storedTasks.splice(index, 1);
      e.target.parentElement.remove();
      localStorage.setItem('tasks', JSON.stringify(storedTasks));
      taskBody.style.backgroundColor = '';
    } else {
      storedTasks.splice(index, 1);
      e.target.parentElement.remove();
      localStorage.setItem('tasks', JSON.stringify(storedTasks));
    }
  }

  // handle completed tasks
  let indexForComplete = storedTasks.findIndex(t => t.title === e.target.textContent);
  if (e.target.matches('.task p') && storedTasks[indexForComplete].isCompleted === false) {
    storedTasks[indexForComplete].isCompleted = true;
    localStorage.setItem('tasks', JSON.stringify(storedTasks));
  } else {
    storedTasks[indexForComplete].isCompleted = false;
    localStorage.setItem('tasks', JSON.stringify(storedTasks));
  }
  showCompletedTask();
});

const logoutBtn = document.querySelector('.taskHead button');

logoutBtn.addEventListener('click', () => {
  window.location.href = './index.html';
})