// tasks for Day 1 Office
const day1Tasks = {

    boss: false,
    shred: false,
    type: false,
    print: false

};

//Set office tasks for day 1 to false
let day1Complete = false;
let officeInstructionShown = false;

//Ingame notifications for tasking progress
function showNotification(message) {

    const notification =
        document.getElementById("gameNotification");

    notification.textContent = message;

    notification.style.display = "block";

    setTimeout(() => {

        notification.style.display = "none";

    }, 4000);

}



//room location debug
function debugPlayerPosition() {

    if (!player || !player())
        return;

    console.log(
        "Room:",
        player().room,
        "X:",
        player().x,
        "Y:",
        player().y
    );
}

setInterval(
    debugPlayerPosition,
    1000
);


//Talk to boss first
function checkOfficeInstruction() {

    if (
        player().room === "3" &&
        !officeInstructionShown
    ) {

        officeInstructionShown = true;

        showNotification(
            "New Assignment: Speak with your manager before beginning today's tasks."
        );

    }

}

setInterval(
    checkOfficeInstruction,
    100
);

//Task checker
function checkDay1Tasks() {

    if (player().room !== "3")
        return;

    // Talk to Boss
    if (
        player().x === 13 &&
        player().y === 5 &&
        !day1Tasks.boss
    ) {

        day1Tasks.boss = true;

        showNotification(
            "Task Complete: Talk to Boss"
        );

    }

    // Shred Documents
    if (
        player().x === 3 &&
        player().y === 12 &&
        !day1Tasks.shred
    ) {

        day1Tasks.shred = true;

        showNotification(
            "Task Complete: Shred Documents"
        );

    }

    // Type Files
    if (
        player().x === 3 &&
        player().y === 6 &&
        !day1Tasks.type
    ) {

        day1Tasks.type = true;

        showNotification(
            "Task Complete: Type Files"
        );

    }

    // Print Documents
    if (
        player().x === 3 &&
        player().y === 5 &&
        !day1Tasks.print
    ) {

        day1Tasks.print = true;

        showNotification(
            "Task Complete: Print Documents"
        );

    }

}


//D1 Teleportation requirments
function checkDay1Exit() {

    if (
        player().room === "3" &&
        player().x === 8 &&
        player().y === 4
    ) {

        if (

            day1Tasks.boss &&
            day1Tasks.shred &&
            day1Tasks.type &&
            day1Tasks.print

        ) {

            if (!day1Complete) {

                day1Complete = true;

                showNotification(
                    "DAILY PRODUCTIVITY TARGET ACHIEVED"
                );

                setTimeout(
                    teleportToD1Score,
                    1500
                );

            }

        }
        else {

            showNotification(
                "Complete all assigned tasks."
            );

        }

    }

}

//Run Task checker and D1 Teleportation Requirments
setInterval(
    checkDay1Tasks,
    100
);

setInterval(
    checkDay1Exit,
    100
);

//Teleportation Function
function teleportToD1Score() {

    state.room = "4";

    player().room = "4";

    player().x = 1;
    player().y = 12;

    initRoom("4");

}


//Get ready in the morning for work
const morningTasks = {

    news: false,

    breakfast: false,

    cook: false,

    dishes: false

};

function updateMorningPanel() {

    const panel =
        document.getElementById("taskPanel");

    panel.innerHTML = `

        <h3>GET READY FOR WORK</h3>

        <p>
        ${morningTasks.news ? "☑" : "☐"}
        Watch Morning News
        </p>

        <p>
        ${morningTasks.breakfast ? "☑" : "☐"}
        Eat Breakfast
        </p>

        <p>
        ${morningTasks.cook ? "☑" : "☐"}
        Make Breakfast
        </p>

        <p>
        ${morningTasks.dishes ? "☑" : "☐"}
        Wash Dishes
        </p>

    `;

}

//Morning work routine check
function checkMorningTasks() {

    if (player().room !== "0")
        return;

    // Watch News

    const onCouch =

        (player().x === 4 && player().y === 8) ||
        (player().x === 5 && player().y === 8) ||
        (player().x === 6 && player().y === 9) ||
        (player().x === 5 && player().y === 10) ||
        (player().x === 4 && player().y === 10) ||
        (player().x === 3 && player().y === 9);

    if (
        onCouch &&
        !morningTasks.news
    ) {

        morningTasks.news = true;

        showNotification(
            "Morning News Watched"
        );

        updateMorningPanel();

    }

    // Eat Breakfast

    if (

        (
            (player().x === 11 &&
            player().y === 8)

            ||

            (player().x === 11 &&
            player().y === 10)

        )

        &&

        !morningTasks.breakfast

    ) {

        morningTasks.breakfast = true;

        showNotification(
            "Breakfast Eaten"
        );

        updateMorningPanel();

    }

    // Make Breakfast

    if (
        player().x === 12 &&
        player().y === 4 &&
        !morningTasks.cook
    ) {

        morningTasks.cook = true;

        showNotification(
            "Breakfast Prepared"
        );

        updateMorningPanel();

    }

    // Wash Dishes

    if (
        player().x === 12 &&
        player().y === 5 &&
        !morningTasks.dishes
    ) {

        morningTasks.dishes = true;

        showNotification(
            "Dishes Washed"
        );

        updateMorningPanel();

    }

}

//Run CHeck for morning routine
setInterval(
    checkMorningTasks,
    100
);


//Hide Morning Panel outside of room 0 and 1
function checkMorningPanel() {

    const panel =
        document.getElementById("taskPanel");

    if ((player().room === "0")||(player().room === "1")) {

        panel.style.display = "block";

        updateMorningPanel();

    }
    else {

        panel.style.display = "none";

    }

}

setInterval(
    checkMorningPanel,
    100
);

