// ==========================================
// 1. LOCAL STORAGE
// ==========================================

function loadData(key, defaultValue) {
    const data = localStorage.getItem(key);

    if (data === null) {
        return defaultValue;
    }

    return JSON.parse(data);
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}


// ==========================================
// 2. DAILY GOALS
// ==========================================

const goalInput = document.getElementById("goalInput");
const addGoalBtn = document.getElementById("addGoalBtn");
const goalList = document.getElementById("goalList");

let goals = loadData("goals", []);

function renderGoals() {

    goalList.innerHTML = "";

    goals.forEach(function(goal, index) {

        const li = document.createElement("li");

        const goalText = document.createElement("span");
        goalText.textContent = goal.text;

        if (goal.completed) {
            li.classList.add("completed");
        }

        goalText.addEventListener("click", function() {

            goal.completed = !goal.completed;

            saveData("goals", goals);

            renderGoals();
        });

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function() {

            goals.splice(index, 1);

            saveData("goals", goals);

            renderGoals();
        });

        li.appendChild(goalText);
        li.appendChild(deleteBtn);

        goalList.appendChild(li);
    });
}

function addGoal() {

    const text = goalInput.value.trim();

    if (text === "") {
        alert("Please enter a goal!");
        return;
    }

    goals.push({
        text: text,
        completed: false
    });

    goalInput.value = "";

    saveData("goals", goals);

    renderGoals();
}

addGoalBtn.addEventListener("click", addGoal);

goalInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addGoal();
    }
});

renderGoals();


// ==========================================
// 3. POMODORO TIMER
// ==========================================

const timerDisplay = document.getElementById("timerDisplay");
const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");

let mode = "focus";

let remainingTime = 25 * 60;

let timerInterval = null;

let endTime = null;

const timerCard = timerDisplay.parentElement;

const modeBtn = document.createElement("button");

modeBtn.textContent = "Switch to Break";

timerCard.appendChild(modeBtn);


function updateTimerDisplay() {

    const minutes = Math.floor(remainingTime / 60);

    const seconds = remainingTime % 60;

    const formattedMinutes = String(minutes).padStart(2, "0");

    const formattedSeconds = String(seconds).padStart(2, "0");

    timerDisplay.textContent =
        formattedMinutes + ":" + formattedSeconds;
}


function startTimer() {

    // Prevent multiple timers running together

    if (timerInterval !== null) {
        return;
    }

    endTime = Date.now() + remainingTime * 1000;

    startBtn.textContent = "Pause";

    timerInterval = setInterval(function() {

        remainingTime = Math.max(
            0,
            Math.ceil((endTime - Date.now()) / 1000)
        );

        updateTimerDisplay();

        if (remainingTime === 0) {

            clearInterval(timerInterval);

            timerInterval = null;

            startBtn.textContent = "Start";

            if (mode === "focus") {

                completeSession();

                alert("Focus session completed! Take a break.");

            } else {

                alert("Break completed! Ready to focus?");
            }

            switchMode();
        }

    }, 1000);
}


function pauseTimer() {

    if (timerInterval === null) {
        return;
    }

    clearInterval(timerInterval);

    timerInterval = null;

    startBtn.textContent = "Start";
}


function resetTimer() {

    pauseTimer();

    if (mode === "focus") {
        remainingTime = 25 * 60;
    } else {
        remainingTime = 5 * 60;
    }

    updateTimerDisplay();
}


function switchMode() {

    pauseTimer();

    if (mode === "focus") {

        mode = "break";

        remainingTime = 5 * 60;

        modeBtn.textContent = "Switch to Focus";

    } else {

        mode = "focus";

        remainingTime = 25 * 60;

        modeBtn.textContent = "Switch to Break";
    }

    updateTimerDisplay();
}


startBtn.addEventListener("click", function() {

    if (timerInterval === null) {
        startTimer();
    } else {
        pauseTimer();
    }
});

resetBtn.addEventListener("click", resetTimer);

modeBtn.addEventListener("click", switchMode);

updateTimerDisplay();


// ==========================================
// 4. SESSION TRACKING AND STATISTICS
// ==========================================

const studyTime = document.getElementById("studyTime");
const sessions = document.getElementById("sessions");
const streak = document.getElementById("streak");

let sessionHistory = loadData("sessionHistory", []);


function getDateString(date) {

    const year = date.getFullYear();

    const month = date.getMonth() + 1;

    const day = date.getDate();

    return year + "-" + month + "-" + day;
}


function completeSession() {

    sessionHistory.push({
        date: getDateString(new Date()),
        duration: 25
    });

    saveData("sessionHistory", sessionHistory);

    updateStats();

    renderHistory();
}


function calculateStreak() {

    const studyDates = sessionHistory.map(function(session) {
        return session.date;
    });

    const currentDate = new Date();

    // A streak can continue if the user studied
    // today or yesterday.

    if (!studyDates.includes(getDateString(currentDate))) {

        currentDate.setDate(currentDate.getDate() - 1);
    }

    let count = 0;

    while (studyDates.includes(getDateString(currentDate))) {

        count++;

        currentDate.setDate(currentDate.getDate() - 1);
    }

    return count;
}


function updateStats() {

    const today = getDateString(new Date());

    const todaySessions = sessionHistory.filter(function(session) {

        return session.date === today;
    });

    const totalMinutes = todaySessions.reduce(
        function(total, session) {

            return total + session.duration;

        }, 0
    );

    studyTime.textContent = totalMinutes + " min";

    sessions.textContent = todaySessions.length;

    streak.textContent = calculateStreak() + " days";
}

updateStats();


// ==========================================
// 5. SESSION HISTORY
// ==========================================

const historySection = document.createElement("section");

historySection.classList.add("section");

const historyHeading = document.createElement("h2");

historyHeading.textContent = "Recent Sessions";

const historyList = document.createElement("ul");

historyList.id = "goalList";

historySection.appendChild(historyHeading);

historySection.appendChild(historyList);

timerCard.parentElement.after(historySection);


function renderHistory() {

    historyList.innerHTML = "";

    if (sessionHistory.length === 0) {

        const message = document.createElement("li");

        message.textContent = "No completed sessions yet.";

        historyList.appendChild(message);

        return;
    }

    const recentSessions = sessionHistory.slice(-5).reverse();

    recentSessions.forEach(function(session) {

        const li = document.createElement("li");

        li.textContent =
            session.date + " — " +
            session.duration + " minutes";

        historyList.appendChild(li);
    });
}

renderHistory();


// ==========================================
// 6. STUDY ROOMS
// ==========================================

const roomsContainer =
    document.getElementById("roomsContainer");

let rooms = loadData("rooms", [

    {
        name: "Mathematics",
        description: "Preparing for exams",
        members: 4,
        joined: false
    },

    {
        name: "Programming",
        description: "Learning JavaScript",
        members: 6,
        joined: false
    },

    {
        name: "Competitive Coding",
        description: "Solving daily problems",
        members: 3,
        joined: false
    }
]);


function renderRooms() {

    roomsContainer.innerHTML = "";

    rooms.forEach(function(room) {

        const card = document.createElement("div");

        card.classList.add("room-card");

        const name = document.createElement("h3");

        name.textContent = room.name;

        const description = document.createElement("p");

        description.textContent = room.description;

        const members = document.createElement("span");

        members.textContent = room.members + " members";

        const joinBtn = document.createElement("button");

        joinBtn.classList.add("join-btn");

        if (room.joined) {

            joinBtn.textContent = "Leave Room";

        } else {

            joinBtn.textContent = "Join Room";
        }

        joinBtn.addEventListener("click", function() {

            if (room.joined) {

                room.joined = false;

                room.members--;

            } else {

                room.joined = true;

                room.members++;
            }

            saveData("rooms", rooms);

            renderRooms();
        });

        card.appendChild(name);

        card.appendChild(description);

        card.appendChild(members);

        card.appendChild(joinBtn);

        roomsContainer.appendChild(card);
    });
}


// ==========================================
// 7. CREATE A NEW ROOM
// ==========================================

const roomForm = document.createElement("form");

roomForm.classList.add("room-form");

const roomNameInput = document.createElement("input");

roomNameInput.placeholder = "Room name";

roomNameInput.required = true;

const roomDescriptionInput = document.createElement("input");

roomDescriptionInput.placeholder = "What will you study?";

roomDescriptionInput.required = true;

const createRoomBtn = document.createElement("button");

createRoomBtn.textContent = "Create Room";

createRoomBtn.type = "submit";

roomForm.appendChild(roomNameInput);

roomForm.appendChild(roomDescriptionInput);

roomForm.appendChild(createRoomBtn);

roomsContainer.before(roomForm);


roomForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = roomNameInput.value.trim();

    const description = roomDescriptionInput.value.trim();

    if (name === "" || description === "") {

        alert("Please fill in both fields.");

        return;
    }

    rooms.push({
        name: name,
        description: description,
        members: 1,
        joined: true
    });

    saveData("rooms", rooms);

    roomNameInput.value = "";

    roomDescriptionInput.value = "";

    renderRooms();
});

renderRooms();

