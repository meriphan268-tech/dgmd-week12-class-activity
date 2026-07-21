// Global Variables
const toDoInput = document.getElementById('addTaskInput');


const searchBox = document.getElementById('searchBox');
const removeAll = document.getElementById('clrSrch');
const notificationBox = document.getElementById('notificationBox');

const toDoList = document.querySelector("ul.todos");

const addForm = document.getElementById('addTask');

const toDoListItems = [];



// Event Listeners
addForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (toDoInput.value != "") {
        toDoInput.classList.remove("error");

        // ----- HOMEWORK - 2 -----
        // Check if the item already exists

        if(toDoListItems.includes(toDoInput.value)) {
            toDoInput.classList.add("error");
            notificationBox.textContent = toDoInput.value + "already exists."
            return;
        }

        // ----- HOMEWORK - 2 END-----

        toDoListItems.push(toDoInput.value);

        displayTasks();

        toDoInput.value = ""
        toDoInput.focus();
        notificationBox.textContent = "";
    }
    else {
        toDoInput.classList.add("error");
    }
});


const sortTasksButton = document.getElementById("sortTasks");
let sortAscending = true;
sortTasksButton.addEventListener("click", () => {
    const sortedTasks = [...toDoListItems].sort((a, b) => {
        if (sortAscending) {
            return a.localeCompare(b);
        }
        return b.localeCompare(a);
    });
    sortTasksButton.value = sortAscending ? "Sort Z–A" : "Sort A–Z";
    sortAscending = !sortAscending;
    displayTasks(sortedTasks);
});




searchBox.addEventListener("keyup", () => {


// ----- HOMEWORK - 1 -----

    // let filteredArray = toDoListItems.filter((item) => {
    //     if (item.toLowerCase().includes(searchBox.value.toLowerCase())) {
    //         return true;
    //     }
    //     else { return false; }
    // });

    // displayTasks(filteredArray);

    displayTasks();
    
});

removeAll.addEventListener("click", ()=>{
    searchBox.value = "";
    displayTasks();
})

// Functions

function displayTasks(taskArray = toDoListItems) {

    toDoList.innerHTML = "";


    if(searchBox.value != ""){
        let filteredArray = taskArray.filter((item) => {
            if (item.toLowerCase().includes(searchBox.value.toLowerCase())) {
                return true;
            }
            else { return false; }
        });

        taskArray = filteredArray;
    }

    if (taskArray.length > 0) {
        for (let i = 0; i < taskArray.length; i++) {
            const item = taskArray[i];

            toDoList.innerHTML += `<li id="task${i}" class="list-group-item d-flex justify-content-between align-items-center">
                                        <span>${item}</span>
                                        <i class="far fa-trash-alt delete" onClick="deleteTask(${i})"></i>
                                    </li>`
        }
    }
    else {
        toDoList.innerHTML = "<li>No Tasks Found</li>";
    }
}

