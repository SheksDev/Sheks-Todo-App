const taskInput = document.querySelector('.addTask input');
const addTaskBtn = document.querySelector('.addTask button');
const taskBody = document.querySelector('.taskBody');
const taskBox = document.querySelector('.task');

let tasks = [];

const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');

class Task {
  constructor(name) {
    this.name = name;
    this.isComplete = false;
  }

  addTask() {
    let taskTag = `
      <div class="task">
        <p>${this.name}</p>
        <div class="delete">X</div>
      </div>
    `;
    taskBody.innerHTML += taskTag;
    taskBody.style.backgroundColor = '#F7B2AD';
    taskInput.value = "";
    localStorage.setItem('tasks', JSON.stringify(storedTasks));
  }

  showTasks() {
    storedTasks.forEach(task => {
      let taskTag = `
        <div class="task">
          <p>${task.name}</p>
          <div class="delete">X</div>
        </div>
      `;
      taskBody.innerHTML += taskTag;
      taskBody.style.backgroundColor = '#F7B2AD';
    })
    return this;
  }

  showCompletedTasks() {
    document.querySelectorAll('.task p').forEach((task, index) => {
      if (storedTasks[index].isComplete === true) {
        task.style.textDecoration = 'line-through';
      } else {
        task.style.textDecoration = 'none';
      };
    });
    return this;
  }
}

addTaskBtn.addEventListener('click', () => {
  let task = new Task(taskInput.value);
  storedTasks.push(task);
  task.addTask();
})

let show = new Task();
show.showTasks().showCompletedTasks();


taskBody.addEventListener('click', (e) => {

  // delete tasks function
  if (e.target.matches('.task div')) {
    let index = storedTasks.findIndex(task => task.title === e.target.previousElementSibling.textContent);

    if (index === 0 && storedTasks.length === 1) {
      storedTasks.splice(index, 1);
      e.target.parentElement.remove();
      taskBody.style.backgroundColor = '';
    } else {
      storedTasks.splice(index, 1);
      e.target.parentElement.remove();
    }
    localStorage.setItem('tasks', JSON.stringify(storedTasks));
  }

  // handle completed tasks
  let indexForComplete = storedTasks.findIndex(t => t.name === e.target.textContent);

  if (e.target.matches('.task p') && storedTasks[indexForComplete].isComplete === false) {
    storedTasks[indexForComplete].isComplete = true;
  } else {
    storedTasks[indexForComplete].isComplete = false;
  }

  localStorage.setItem('tasks', JSON.stringify(storedTasks));
  show.showCompletedTasks();
});
