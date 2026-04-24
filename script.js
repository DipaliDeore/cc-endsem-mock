// script.js - Task Manager App

document.addEventListener('DOMContentLoaded', () => {
    const taskForm = document.getElementById('task-form');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');
    const alertBox = document.getElementById('alert');

    // Load tasks from LocalStorage
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    renderTasks();

    // Add Task Event
    taskForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const taskText = taskInput.value.trim();
        if (!taskText) {
            showAlert('Task cannot be empty!');
            return;
        }
        const newTask = {
            id: Date.now(),
            text: taskText,
            completed: false
        };
        tasks.push(newTask);
        saveTasks();
        renderTasks();
        taskInput.value = '';
        taskInput.focus();
    });

    // Render Tasks
    function renderTasks() {
        taskList.innerHTML = '';
        if (tasks.length === 0) {
            taskList.innerHTML = '<li class="list-group-item text-center text-muted">No tasks yet.</li>';
            return;
        }
        tasks.forEach(task => {
            const li = document.createElement('li');
            li.className = 'list-group-item d-flex align-items-center' + (task.completed ? ' completed' : '');
            li.setAttribute('data-id', task.id);

            // Task text
            const span = document.createElement('span');
            span.className = 'task-text flex-grow-1';
            span.textContent = task.text;
            span.style.cursor = 'pointer';
            span.addEventListener('click', () => toggleComplete(task.id));

            // Complete button
            const completeBtn = document.createElement('button');
            completeBtn.className = 'btn btn-sm btn-complete btn-outline-success';
            completeBtn.innerHTML = '<i class="bi ' + (task.completed ? 'bi-arrow-counterclockwise' : 'bi-check-lg') + '"></i>';
            completeBtn.title = task.completed ? 'Mark as Incomplete' : 'Mark as Complete';
            completeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                toggleComplete(task.id);
            });

            // Delete button
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'btn btn-sm btn-delete btn-outline-danger';
            deleteBtn.innerHTML = '<i class="bi bi-trash"></i>';
            deleteBtn.title = 'Delete Task';
            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                deleteTask(task.id);
            });

            li.appendChild(span);
            li.appendChild(completeBtn);
            li.appendChild(deleteBtn);
            taskList.appendChild(li);
        });
    }

    // Save tasks to LocalStorage
    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    // Delete Task
    function deleteTask(id) {
        tasks = tasks.filter(task => task.id !== id);
        saveTasks();
        renderTasks();
    }

    // Toggle Complete
    function toggleComplete(id) {
        tasks = tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        );
        saveTasks();
        renderTasks();
    }

    // Show Alert
    function showAlert(message) {
        alertBox.textContent = message;
        alertBox.classList.remove('d-none');
        alertBox.style.opacity = 1;
        setTimeout(() => {
            alertBox.style.opacity = 0;
            setTimeout(() => alertBox.classList.add('d-none'), 300);
        }, 1800);
    }
});
