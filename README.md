# Task Manager & Random Quote App

A functional web application that combines a personal task manager with a motivational quote generator. This project was built to demonstrate core JavaScript concepts, DOM manipulation, and API integration.

## 🚀 Features

- **Task Management**:
  - Add tasks with unique IDs.
  - Mark tasks as completed (toggle status).
  - Delete tasks from the list.
  - Real-time counter showing remaining active tasks.
- **Dynamic Quotes**:
  - Fetches random motivational quotes from an external REST API (`https://dummyjson.com/quotes`).
  - Includes a "spinning" animation effect during data retrieval.
- **Data Persistence**:
  - Uses `localStorage` to save your task list so it remains available even after refreshing the page.
- **Responsive Design**:
  - Styled with CSS to provide a clean, modern user interface.

## 🛠️ Technical Implementation

- **HTML5**: Structured semantic content.
- **CSS3**: Layout, styling, and animations.
- **JavaScript (ES6+)**:
  - **DOM Selection & Manipulation**: Using `getElementById`, `createElement`, and template literals.
  - **State Management**: Managing application data using arrays and objects.
  - **Async/Await**: Handling network requests to external APIs.
  - **Array Methods**: Utilizing `.filter()` and `.map()` for data processing.
  - **Event Listeners**: Handling user interactions (clicks, keypresses).

## 📁 Project Structure

- `index.html`: The main entry point and UI structure.
- `style.css`: Contains all visual styling and animations.
- `script.js`: The "brain" of the app, containing logic for tasks, API calls, and local storage.
- `PROJECT_HANDBOOK.md`: Detailed technical documentation.
- `EXAM_GUIDE.md`: Study notes and requirements.

---
*Created for educational purposes.*
