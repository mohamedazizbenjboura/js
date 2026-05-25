# 🎓 Oral Exam Guide: TASKFLOW Dashboard

This guide maps every requirement from the teacher's `js.txt` file to the code and UI of your project. Use this to explain your work during the presentation.

---

## 1. Mastery of DOM Manipulation
*   **Requirement:** "La maîtrise de la manipulation du DOM"
*   **Code Location:** `script.js` -> Section 1 (Selectors) and `saveAndRender()` function.
*   **What to say:** 
    > "I use `document.getElementById` to link my HTML elements to JavaScript. Inside the `saveAndRender` function, I use `document.createElement('li')` to dynamically generate the task list based on the data."
*   **UI Location:** The entire task list area that updates as you add/remove items.

## 2. Event Management
*   **Requirement:** "La gestion des événements"
*   **Code Location:** `script.js` -> Section 6 (Event Listeners).
*   **What to say:** 
    > "I used `.addEventListener` for the 'Click' on the Add button and the 'Keypress' (Enter key) on the keyboard. I also used inline `onclick` events for the delete and toggle functions to keep the event handling direct and efficient."
*   **UI Location:** The "Create Task" button, the Refresh icon, and the Delete buttons.

## 3. JavaScript Data Structures
*   **Requirement:** "L'utilisation des structures de données JavaScript"
*   **Code Location:** `script.js` -> `let tasks = [];` (Array) and `const newTask = { ... }` (Object).
*   **What to say:** 
    > "The app is 'Data-Driven.' I store all tasks in an **Array of Objects**. Each object contains an ID, the task text, and a boolean for the completed status. This allows me to use array methods like `.map()` and `.filter()`."
*   **UI Location:** The list of tasks (representing the array) and the "items left" counter.

## 4. Organization & Modularity
*   **Requirement:** "L'organisation et la modularité du code"
*   **Code Location:** The structured sections in `script.js` (1 through 6).
*   **What to say:** 
    > "I followed a modular pattern by separating my logic into specific functions: `fetchQuote` for the API, `addTask` for the logic, and `saveAndRender` for the UI. This makes the code organized and easy to explain."
*   **UI Location:** The Bento Grid layout itself reflects this modularity (each section has its own tile).

## 5. Data Validation & Control
*   **Requirement:** "La validation et le contrôle des données"
*   **Code Location:** `script.js` -> Inside `addTask()`.
*   **What to say:** 
    > "I implemented a check: `if (text === "") return;`. This prevents the user from adding empty or blank tasks, ensuring the data integrity of my list."
*   **UI Location:** Try clicking "Create Task" with nothing typed; nothing happens.

## 6. Web Storage (LocalStorage)
*   **Requirement:** "L'utilisation du Web Storage (localStorage / sessionStorage)"
*   **Code Location:** `script.js` -> `saveAndRender()` and `loadTasks()`.
*   **What to say:** 
    > "I used `localStorage` to ensure the user doesn't lose their data. I use `JSON.stringify` to save the array and `JSON.parse` to retrieve it when the app initializes."
*   **UI Location:** Refresh the browser—your tasks are still there!

## 7. Fetch API & Async/Await
*   **Requirement:** "Communication via fetch(), API REST, et gestion asynchrone (Promise, async/await)"
*   **Code Location:** `script.js` -> `async function fetchQuote()`.
*   **What to say:** 
    > "I used the modern `async/await` syntax to fetch data from a REST API. This returns a **Promise**. By using `await`, I handle the asynchronous response cleanly, ensuring the UI stays responsive while the data is loading."
*   **UI Location:** The "Daily Inspiration" tile at the top.

---

## 🏆 Final Master Tip
If she asks why you chose this design:
> "I chose a **Bento Grid** layout. It's a modern design pattern that uses **CSS Grid** to create a dashboard feel. It allows for a clean separation of concerns: one tile for inspiration (External API), one for input (Validation), and one for management (Data Structures)."
