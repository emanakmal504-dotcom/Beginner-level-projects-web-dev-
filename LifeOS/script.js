
// 1. DATE
const today = new Date();

document.getElementById("date").append(
  today.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  })
);

// 2. SEARCH FUNCTIONALITY
const searchInput = document.getElementById("searchinput");
const searchButton = document.getElementById("searchbutton");

searchButton.addEventListener("click", () => {
  const searchvalue = searchInput.value.toLowerCase().trim();

  if (searchvalue === "overview"||"Overview"||"over view") {
    document.getElementById("overview").scrollIntoView({ behavior: "smooth" });
  } else if (searchvalue === "my tasks") {
    document.getElementById("mytask").scrollIntoView({ behavior: "smooth" });
  } else if (searchvalue === "daily habits") {
    document.getElementById("dailyhabits").scrollIntoView({ behavior: "smooth" });
  } else if (searchvalue === "focus room") {
    document.getElementById("focus").scrollIntoView({ behavior: "smooth" });
  } else {
    alert("No results found for your search.");
  }
});

// MY TASK FUNCTIONALITY

const taskInput = document.getElementById("taskInput");
const addTaskButton = document.getElementById("addTaskButton");
const taskList = document.getElementById("taskList");

// Statistics elements
const totalCount = document.getElementById("number");
const completedCount = document.getElementById("completedcount");
const dailyProgress = document.getElementById("dailyprogress");

// localstorage for tasks
let tasks = JSON.parse(localStorage.getItem("lifeosTasks")) || [];

// Save tasks in Local Storage
function saveTasks() {
    localStorage.setItem("lifeosTasks", JSON.stringify(tasks));
}

// Update statistics
function updateCounts() {
    const allTasks = tasks.length;

    const completedTasks = tasks.filter(task => task.completed).length;

    const progress = allTasks === 0
        ? 0
        : Math.round((completedTasks / allTasks) * 100);

    totalCount.textContent = allTasks;
    completedCount.textContent = completedTasks;
    dailyProgress.textContent = progress + "%";
}

// Display tasks on webpage
function showTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const taskItem = document.createElement("div");
        taskItem.classList.add("task-item");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        const taskText = document.createElement("span");
        taskText.textContent = task.text;

        if (task.completed) {
            taskText.style.textDecoration = "line-through";
        }

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "×";
        deleteButton.classList.add("delete-task");

        // Complete task
        checkbox.addEventListener("change", () => {
            tasks[index].completed = checkbox.checked;

            saveTasks();
            showTasks();
        });

        // Delete task
        deleteButton.addEventListener("click", () => {
            tasks.splice(index, 1);

            saveTasks();
            showTasks();
        });

        taskItem.appendChild(checkbox);
        taskItem.appendChild(taskText);
        taskItem.appendChild(deleteButton);

        taskList.appendChild(taskItem);
    });

    updateCounts();
}

// Add new task
addTaskButton.addEventListener("click", () => {

    const taskValue = taskInput.value.trim();

    if (taskValue === "") {
        alert("Please enter a task.");
        return;
    }

    tasks.push({
        text: taskValue,
        completed: false
    });

    saveTasks();
    showTasks();

    taskInput.value = "";
});

// Load saved tasks when page opens
showTasks();



//theme button
const themeButton = document.getElementById("togglebutton");
themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
});


// DAILY HABITS FUNCTIONALITY

const addHabitButton = document.getElementById("addHabitButton");
const habitsList = document.querySelector(".habits-list");

// Load saved habits
let habits = JSON.parse(localStorage.getItem("lifeosHabits")) || [];

// Save habits
function saveHabits() {
    localStorage.setItem("lifeosHabits", JSON.stringify(habits));
}

// Display habits
function showHabits() {

    habitsList.innerHTML = "";

    habits.forEach((habit, index) => {

        const habitItem = document.createElement("div");
        habitItem.classList.add("habit-item");

        const habitText = document.createElement("span");
        habitText.textContent = habit;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "×";
        deleteButton.classList.add("delete-habit");

        deleteButton.addEventListener("click", () => {
            habits.splice(index, 1);

            saveHabits();
            showHabits();
        });

        habitItem.appendChild(habitText);
        habitItem.appendChild(deleteButton);

        habitsList.appendChild(habitItem);
    });

    // Show Add button only when no input is open
    addHabitButton.style.display =
        document.getElementById("habitInput") ? "none" : "flex";
}

// Create input when Add button is clicked
addHabitButton.addEventListener("click", () => {

    if (document.getElementById("habitInput")) return;

    const inputArea = document.createElement("div");
    inputArea.classList.add("habits-input-area");

    const habitInput = document.createElement("input");
    habitInput.type = "text";
    habitInput.placeholder = "Enter a new habit...";
    habitInput.id = "habitInput";

    const enterButton = document.createElement("button");
    enterButton.textContent = "Enter";
    enterButton.type = "button";

    inputArea.appendChild(habitInput);
    inputArea.appendChild(enterButton);

    habitsList.before(inputArea);

    addHabitButton.style.display = "none";
    habitInput.focus();

    enterButton.addEventListener("click", () => {

        const habitValue = habitInput.value.trim();

        if (habitValue === "") {
            alert("Please enter a habit!");
            return;
        }

        habits.push(habitValue);

        saveHabits();

        inputArea.remove();

        showHabits();
    });
});

// Load habits when page opens
showHabits();

// FOCUS ROOM TIMER

const focusTimerDisplay = document.querySelector(".timer-pill p");

const startButton = document.getElementById("start");
const pauseButton = document.getElementById("pause");
const resetButton = document.getElementById("reset");

let focusTimeLeft = 25 * 60;
let focusTimerInterval = null;

// Display timer
function updateFocusTimer() {

    const minutes = Math.floor(focusTimeLeft / 60);
    const seconds = focusTimeLeft % 60;

    focusTimerDisplay.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

// Start timer
startButton.addEventListener("click", () => {

    if (focusTimerInterval !== null || focusTimeLeft <= 0) {
        return;
    }

    focusTimerInterval = setInterval(() => {

        focusTimeLeft--;
        updateFocusTimer();

        if (focusTimeLeft <= 0) {

            clearInterval(focusTimerInterval);
            focusTimerInterval = null;

            alert("Focus session completed!");
        }

    }, 1000);

});

// Pause timer
pauseButton.addEventListener("click", () => {

    clearInterval(focusTimerInterval);
    focusTimerInterval = null;

});

// Reset timer
resetButton.addEventListener("click", () => {

    clearInterval(focusTimerInterval);

    focusTimerInterval = null;
    focusTimeLeft = 25 * 60;

    updateFocusTimer();

});

// Initial display
updateFocusTimer();



