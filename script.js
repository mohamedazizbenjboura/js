// SECTION 1: DOM SELECTORS (Requirement: Mastering the DOM)
// We select the paragraph where the quote will be shown
const quoteText = document.getElementById('quote-text');
// We select the small text element for the quote's author
const quoteAuthor = document.getElementById('quote-author');
// We select the button that lets the user get a new quote
const refreshQuoteBtn = document.getElementById('refresh-quote');
// We select the textarea where the user types their new task
const taskInput = document.getElementById('task-input');
// We select the "Create Task" button
const addBtn = document.getElementById('add-btn');
// We select the UL (list) where all tasks will be displayed
const taskList = document.getElementById('task-list');
// We select the span that shows how many items are left to do
const itemsLeft = document.getElementById('items-left');

// SECTION 2: APPLICATION STATE (Requirement: Data Structures)
// This array will hold all our task objects (id, text, completed status)
let tasks = [];

// SECTION 3: API & ASYNC LOGIC (Requirement: Fetch, Async/Await, Promises)
// We use 'async' because we are performing a network request
async function fetchQuote() {
    // We add a CSS class to make the refresh icon spin while loading
    refreshQuoteBtn.classList.add('spinning');
    try {
        // We 'await' the fetch request to the external REST API
        const response = await fetch('https://dummyjson.com/quotes/random');
        // We convert the raw response into a usable JSON object
        const data = await response.json();
        // We update the DOM text with the quote from the API
        quoteText.textContent = `"${data.quote}"`;
        // We update the DOM text with the author from the API
        quoteAuthor.textContent = data.author;
    } catch (error) {
        // If the API fails, we show a default message so the app doesn't break
        quoteText.textContent = "Stay focused and keep moving forward.";
        quoteAuthor.textContent = "Proverb";
    } finally {
        // After 500ms, we stop the spinning animation
        setTimeout(() => refreshQuoteBtn.classList.remove('spinning'), 500);
    }
}

// SECTION 4: TASK LOGIC (Requirement: Event Management & Logic)
// Function to add a new task from the input
function addTask() {
    // We get the text and 'trim' any extra spaces
    const text = taskInput.value.trim();
    // VALIDATION: If the text is empty, we stop the function here
    if (text === "") return;

    // We create a new task object (Requirement: Using Objects)
    const newTask = {
        id: Date.now(), // Unique ID based on the current timestamp
        text: text,     // The text the user typed
        completed: false // Default status is not completed
    };

    // We add the new object into our tasks array
    tasks.push(newTask);
    // We clear the input field to make it ready for the next task
    taskInput.value = "";
    // We save the data and update what is shown on the screen
    saveAndRender();
}

// Function to remove a task by its ID
function deleteTask(id) {
    // We use .filter() to create a new array without the deleted task
    tasks = tasks.filter(task => task.id !== id);
    // We save the updated array and redraw the list
    saveAndRender();
}

// Function to switch a task between 'done' and 'not done'
function toggleTask(id) {
    // We use .map() to find the task and flip its completed status
    tasks = tasks.map(task => {
        if (task.id === id) {
            // We use the 'spread' operator (...) to update only the 'completed' property
            return { ...task, completed: !task.completed };
        }
        return task;
    });
    // We save and redraw the list with the new status
    saveAndRender();
}

// SECTION 5: PERSISTENCE & RENDERING (Requirement: Web Storage & DOM Manipulation)
// This function handles saving data and updating the UI
function saveAndRender() {
    // We save the current array to LocalStorage (Requirement: Web Storage)
    localStorage.setItem('myTasks_v2', JSON.stringify(tasks));
    
    // We clear the current list in the DOM before redrawing
    taskList.innerHTML = "";
    
    // We loop through the array to create an HTML element for each task
    tasks.forEach(task => {
        // We create a new LI element
        const li = document.createElement('li');
        // If the task is completed, we add the 'completed' CSS class
        li.className = task.completed ? 'completed' : '';
        
        // We build the inner HTML for the task, including the toggle click and delete button
        li.innerHTML = `
            <div class="task-info" onclick="toggleTask(${task.id})">
                <div class="checkbox">
                    ${task.completed ? '✓' : ''}
                </div>
                <span>${task.text}</span>
            </div>
            <button class="delete-btn" onclick="deleteTask(${task.id})">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
            </button>
        `;
        // We add the newly created LI into our UL in the DOM
        taskList.appendChild(li);
    });

    // We calculate how many tasks are still 'active' (not completed)
    const activeTasks = tasks.filter(t => !t.completed).length;
    // We update the counter text on the screen
    itemsLeft.textContent = `${activeTasks} item${activeTasks !== 1 ? 's' : ''} left`;
}

// Function to load the saved data when the user opens the page
function loadTasks() {
    // We try to get the saved string from LocalStorage
    const saved = localStorage.getItem('myTasks_v2');
    if (saved) {
        // We convert the string back into a JavaScript Array
        tasks = JSON.parse(saved);
        // We show the saved tasks on the screen
        saveAndRender();
    }
}

// SECTION 6: INITIALIZATION (Requirement: Event Management)
// We tell the browser to run addTask when the "Create Task" button is clicked
addBtn.addEventListener('click', addTask);
// We tell the browser to run fetchQuote when the refresh icon is clicked
refreshQuoteBtn.addEventListener('click', fetchQuote);
// We allow the user to press 'Enter' instead of clicking the button
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});

// We run these two functions immediately when the page finishes loading
fetchQuote(); // Get the first quote
loadTasks();  // Load any saved tasks
