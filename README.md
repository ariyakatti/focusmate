
# FocusMate - Study Productivity Dashboard

FocusMate is a frontend web application designed to help students manage their study sessions, daily goals, and study rooms. It combines a Pomodoro timer with task management and session tracking in a single dashboard.

## Live Demo

https://ariyakatti.github.io/focusmate/

## Features

### Pomodoro Timer
- 25-minute focus sessions
- 5-minute breaks
- Start, pause, reset and switch modes
- Automatic session completion tracking

### Daily Goals
- Add new study goals
- Mark goals as completed
- Delete goals
- Save goals using LocalStorage

### Study Rooms
- View predefined study rooms
- Create custom study rooms
- Join and leave rooms
- Track simulated room membership

### Study Statistics
- Track daily study time
- Count completed sessions
- Calculate consecutive study-day streaks
- View recent session history

### Additional Features
- Persistent data using browser LocalStorage
- Responsive layout for desktop and mobile
- Input validation
- Dynamic content using DOM manipulation

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Browser LocalStorage

No frameworks or backend are used.

## Project Structure

focusmate/
├── index.html
├── style.css
├── script.js
└── README.md

## How to Run Locally

1. Download or clone the repository.
2. Open the project folder.
3. Open index.html in a browser.

No installation or dependencies are required.

## JavaScript Concepts Used

- Variables and constants
- Arrays and objects
- Functions
- Loops and conditionals
- Event listeners
- DOM manipulation
- Array methods such as push, splice, filter, map and reduce
- setInterval and clearInterval
- Date and time calculations
- JSON serialization and parsing
- LocalStorage

## Limitations

- Study rooms are simulated locally and do not support real-time multi-user communication.
- Data is stored in the current browser and is not synced across devices.
- The timer is not restored after refreshing the page.
- Study statistics track completed focus sessions.

## Future Improvements

- Real-time collaborative study rooms
- User authentication
- Custom timer durations
- Cloud-based data storage
- Study analytics and charts

## Purpose

This project was built to practise JavaScript, DOM manipulation, event handling, dynamic rendering, and browser-based data persistence.
