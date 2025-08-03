const addTaskBtn = document.getElementById("send");
const cancelTaskBtn = document.getElementById("clear");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("tasks");

let tasks = JSON.parse(localStorage.getItem('tasks'))||[];

const createTaskElement = (task,index) => {
    const li = document.createElement('li');
    li.classList.add('li-item');
    const numberSpan = document.createElement('span');

    numberSpan.classList.add('task-number');

    numberSpan.textContent = index + 1 +". ";

    li.appendChild(numberSpan);

    const textSpan = document.createElement('span');
    textSpan.classList.add('text-container');
    textSpan.textContent = task.text + ' ';

    li.appendChild(textSpan);

    if(task.completed) {
        li.classList.add('completed');
    }

    li.addEventListener('click', (event) => {
        if(event.target.classList.contains('delete-btn')){
            return;
        }

        // task.completed = !task.completed;

        saveTasks();


    });

    const completeBtn = document.createElement('button');

    completeBtn.classList.add('complete-btn');
    completeBtn.textContent = 'Complete';
    completeBtn.addEventListener('click', (evt) => {
        evt.stopPropagation(); 
        task.completed = !task.completed;
        saveTasks(); 
    });

    li.appendChild(completeBtn);
    const deleteBtn = document.createElement('button');

    deleteBtn.classList.add('delete-btn');

    deleteBtn.textContent = 'Delete';

    deleteBtn.addEventListener('click', (evt) => {

        evt.stopPropagation();

        if(confirm('Are you sure to delete?')) {
            tasks.splice(index, 1);
            saveTasks();
        }

    });

    li.appendChild(deleteBtn);
    return li;
}

const loadTasks = () => {
    taskList.innerHTML = '';
    tasks.forEach((task,index) => {
        taskList.appendChild(createTaskElement(task,index));
    });
}

const saveTasks = () => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    loadTasks();
}

loadTasks();

addTaskBtn.addEventListener('click', () => {
    const taskText = taskInput.value.trim();
    if(taskText !== '') {
        const newTask = {
            text: taskText,
            completed: false
        }
        tasks.push(newTask);
        saveTasks();
        taskInput.value = '';
    }
});

cancelTaskBtn.addEventListener('click', () => {
    taskInput.textContent = '';
});