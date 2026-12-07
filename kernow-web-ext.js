
/*
    Kernow Surf School - booking page (extension version).

    Adds a lesson date and a basket that can hold several bookings.
*/


// Find the elements we need

const lessonInfo = document.getElementById("lessonInfo");

const cardGroup = document.getElementById("cardGroup");
const cardPrivate = document.getElementById("cardPrivate");
const cardFamily = document.getElementById("cardFamily");

const form = document.getElementById("bookingForm");

const nameBox = document.getElementById("name");
const lessonBox = document.getElementById("lesson");
const dateBox = document.getElementById("date");
const peopleBox = document.getElementById("people");

const errors = document.getElementById("errors");
const summary = document.getElementById("summary");

const basketList = document.getElementById("basketList");
const basketTotal = document.getElementById("basketTotal");


// The basket - an array of booking objects

const basket = [];


// --------------------------------
// Lesson information
// --------------------------------


// Show a message about a lesson

function showInfo(text) {
    lessonInfo.textContent = text;
}


// Put the default message back

function hideInfo() {
    lessonInfo.textContent =
        "Hover over a lesson to find out more.";
}


// The description for each lesson

const groupText =
    "Group: up to 8 surfers - great fun for beginners.";

const privateText =
    "Private: one-to-one coaching for 1 or 2 people.";

const familyText =
    "Family: a relaxed lesson for children aged 8+.";


cardGroup.addEventListener("mouseover", () =>
    showInfo(groupText)
);

cardPrivate.addEventListener("mouseover", () =>
    showInfo(privateText)
);

cardFamily.addEventListener("mouseover", () =>
    showInfo(familyText)
);


cardGroup.addEventListener("mouseout", hideInfo);
cardPrivate.addEventListener("mouseout", hideInfo);
cardFamily.addEventListener("mouseout", hideInfo);


// --------------------------------
// Prices
// --------------------------------


// Return the price per person for a type of lesson

function getPrice(lesson) {

    switch (lesson) {

        case "group":
            return 35;

        case "private":
            return 65;

        case "family":
            return 30;

        default:
            return 0;
    }
}


// Return the lesson name to display

function getLessonName(lesson) {

    switch (lesson) {

        case "group":
            return "Group";

        case "private":
            return "Private";

        case "family":
            return "Family";

        default:
            return "";
    }
}


// Work out the cost of one booking, including any discount

function getBookingCost(booking) {

    const subtotal =
        getPrice(booking.lesson) * booking.people;

    if (booking.people >= 5) {
        return subtotal * 0.9;
    }

    return subtotal;
}


// --------------------------------
// Basket
// --------------------------------


// Redraw the basket list and total from the basket array

function showBasket() {

    basketList.textContent = "";

    let total = 0;


    for (let i = 0; i < basket.length; i++) {

        const booking = basket[i];

        const cost = getBookingCost(booking);

        total = total + cost;


        const item = document.createElement("li");

        const lessonName =
            getLessonName(booking.lesson);

        const details =
            `${lessonName} - ${booking.people} people (${booking.name})`;

        item.textContent =
            `${ukDate(booking.date)} - ${details}: £${cost.toFixed(2)}`;


        const removeButton =
            document.createElement("button");

        removeButton.type = "button";

        removeButton.textContent = "Remove";


        removeButton.addEventListener("click", () =>
            removeBooking(i)
        );


        item.appendChild(removeButton);

        basketList.appendChild(item);

    }


    if (basket.length === 0) {

        basketTotal.textContent =
            "Your basket is empty.";

    } else {

        basketTotal.textContent =
            `Basket total: £${total.toFixed(2)}`;

    }

}


// Remove one booking from the basket

function removeBooking(index) {

    basket.splice(index, 1);

    showBasket();

}


// --------------------------------
// Dates
// --------------------------------


// Turn "2027-06-14" into the UK format "14/06/2027"

function ukDate(date) {

    return date.split("-").reverse().join("/");

}


// Today's date as text in the same format as the date box (YYYY-MM-DD)

function todayText() {

    const now = new Date();

    const month =
        String(now.getMonth() + 1).padStart(2, "0");

    const day =
        String(now.getDate()).padStart(2, "0");

    return `${now.getFullYear()}-${month}-${day}`;

}


// --------------------------------
// Booking form
// --------------------------------


// Remove all error highlights, messages and any previous summary

function clearMessages() {

    nameBox.classList.remove("error");

    lessonBox.classList.remove("error");

    dateBox.classList.remove("error");

    peopleBox.classList.remove("error");


    errors.textContent = "";

    summary.textContent = "";

    summary.classList.remove("confirmed");

}


// Check the form when the user clicks Add to basket

function validateForm(event) {

    // There is no server, so never actually send the form

    event.preventDefault();

    clearMessages();


    const name = nameBox.value.trim();

    const lesson = lessonBox.value;

    const date = dateBox.value;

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


    // Check the date

    // The date box gives "" if empty, otherwise
    // text like "2027-06-14" - dates in this format
    // can be compared as text.

    if (date === "") {

        message = message + "Please choose a date.\n";

        dateBox.classList.add("error");

    } else if (date < todayText()) {

        message = message + "The lesson date cannot be in the past.\n";

        dateBox.classList.add("error");

    }


    // Check the number of people - a whole number from 1 to 8

    if (!Number.isInteger(people) || people < 1 || people > 8) {

        message = message +
            "Please enter a whole number of people from 1 to 8.\n";

        peopleBox.classList.add("error");

    } else if (lesson === "private" && people > 2) {

        message = message +
            "Private lessons are for 1 or 2 people only.\n";

        peopleBox.classList.add("error");

    }


    // If there are any problems, show them and stop here

    if (message !== "") {

        errors.textContent = message;

        return;

    }


    // Valid - add the booking to the basket as an object

    basket.push({
        name: name,
        lesson: lesson,
        date: date,
        people: people
    });


    showBasket();


    const lessonName = getLessonName(lesson);

    summary.textContent =
        `Added to basket: ${lessonName} lesson on ${ukDate(date)}.`;

    summary.classList.add("confirmed");

}


// --------------------------------
// Event listeners
// --------------------------------

form.addEventListener("submit", validateForm);

form.addEventListener("reset", clearMessages);
