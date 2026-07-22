# Personal Kanban Board

A simple Kanban board built with vanilla JavaScript that allows users to manage tasks across three workflow stages: **To Do**, **In Progress**, and **Done**.

This project was built as part of my software development learning journey to strengthen my understanding of JavaScript fundamentals, DOM manipulation, state management, and application architecture without relying on external frameworks.

## Features

- Add new tasks
- Delete existing tasks
- Move tasks between workflow stages
- Dynamic UI rendering
- Input validation
- Responsive task updates without refreshing the page

## Tech Stack

- HTML5
- CSS3
- JavaScript (ES6)

## How It Works

The application maintains an in-memory array of task objects.

```javascript
{
    id: 1,
    title: "Learn JavaScript",
    status: "to-do"
}
```

Whenever a task is added, deleted, or moved, the application updates the task array and re-renders the board to reflect the latest application state.
