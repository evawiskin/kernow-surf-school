/*
    Kernow Surf School - booking page.
    
    Shows lesson information on hover, validates the booking form
    and calculates the price of a booking.
*/

// Find the elements we need
const lessonInfo = document.getElementById("lessonInfo");

const cardGroup = document.getElementById("cardGroup");
const cardPrivate = document.getElementById("cardPrivate");
const cardFamily = document.getElementById("cardFamily");

const form = document.getElementById("bookingForm");
const nameBox = document.getElementById("name");
const lessonBox = document.getElementById("lesson");
const peopleBox = document.getElementById("people");

const errors = document.getElementById("errors");
const summary = document.getElementById("summary");

// ---------- Lesson information ----------

// Show a message about a lesson
function showInfo(text) {
    lessonInfo.textContent = text;
}

// Put the default message back
function hideInfo() {
    lessonInfo.textContent = "Hover over a lesson to find out more.";
}

// The description for each lesson
const groupText = "Group: up to 8 surfers - great fun for beginners.";
const privateText = "Private: one-to-one coaching for 1 or 2 people.";
const familyText = "Family: a relaxed lesson for children aged 8+.";

cardGroup.addEventListener("mouseover", () => showInfo(groupText));
cardPrivate.addEventListener("mouseover", () => showInfo(privateText));
cardFamily.addEventListener("mouseover", () => showInfo(familyText));

cardGroup.addEventListener("mouseout", hideInfo);
cardPrivate.addEventListener("mouseout", hideInfo);
cardFamily.addEventListener("mouseout", hideInfo);

// ---------- Booking form ----------

// Remove all error highlights, messages and any previous summary
function clearMessages() {
    nameBox.classList.remove("error");
    lessonBox.classList.remove("error");
    peopleBox.classList.remove("error");

    errors.textContent = "";
    summary.textContent = "";

    summary.classList.remove("confirmed");
}

// Work out the price and display the booking summary
function showSummary(name, lesson, people) {

    let pricePerPerson;
    let lessonName;

    // Choose the price for the type of lesson
    switch (lesson) {

        case "group":
            pricePerPerson = 35;
            lessonName = "Group";
            break;

        case "private":
            pricePerPerson = 65;
            lessonName = "Private";
            break;

        case "family":
            pricePerPerson = 30;
            lessonName = "Family";
            break;
    }

    const subtotal = pricePerPerson * people;

    // 10% discount for 5 or more people
    let discount = 0;

    if (people >= 5) {
        discount = subtotal * 0.1;
    }

    const total = subtotal - discount;

    // Build the summary, one line at a time
    let text = `Thank you, ${name}!\n`;

    text = text + `${lessonName} lesson: ${people} x £${pricePerPerson.toFixed(2)}`;
    text = text + ` = £${subtotal.toFixed(2)}\n`;

    if (discount > 0) {
        text = text + `10% group discount: -£${discount.toFixed(2)}\n`;
    }

    text = text + `Total to pay: £${total.toFixed(2)}`;

    summary.textContent = text;
    summary.classList.add("confirmed");
}


// Check the form when the user clicks Book
function validateForm(event) {

    // There is no server, so never actually send the form
    event.preventDefault();

    clearMessages();

    const name = nameBox.value.trim();
    const lesson = lessonBox.value;
    const people = Number(peopleBox.value);

    let message = "";

    // Check the name
    if (name === "") {
        message = message + "Please enter your full name.\n";
        nameBox.classList.add("error");
    }

    // Check a lesson has been chosen
    if (lesson === "") {
        message = message + "Please choose a lesson.\n";
        lessonBox.classList.add("error");
    }

    // Check the number of people - a whole number from 1 to 8
    if (!Number.isInteger(people) || people < 1 || people > 8) {

        message = message + "Please enter a whole number of people from 1 to 8.\n";

        peopleBox.classList.add("error");

    } else if (lesson === "private" && people > 2) {

        message = message + "Private lessons are for 1 or 2 people only.\n";

        peopleBox.classList.add("error");
    }

    // Show the problems, or the booking if there are none
    if (message !== "") {

        errors.textContent = message;

    } else {

        showSummary(name, lesson, people);
    }
}

// Event listeners
form.addEventListener("submit", validateForm);
form.addEventListener("reset", clearMessages);