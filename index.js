/*** Dark Mode ***/

// Step 1: Select the theme button
const themeButton = document.getElementById("theme-button");

// Step 2: Write the callback function
const toggleDarkMode = () => {
    document.body.classList.toggle("dark-mode");
}

// Step 3: Register the click event listener
themeButton.addEventListener("click", toggleDarkMode);

/*** Reduce Motion ***/

// Select the Reduce Motion button
const reduceMotionButton = document.getElementById("reduce-motion-button");

// Create the function
const reduceMotion = () => {
    document.body.classList.toggle("reduce-motion");

    if (document.body.classList.contains("reduce-motion")) {
      reduceMotionButton.textContent = "Reduce Motion: ON";
    } else {
      reduceMotionButton.textContent = "Reduce Motion: OFF";
    }

    if (document.body.classList.contains("reduce-motion")) {
        if (intervalId !== null) {
            clearInterval(intervalId);
            intervalId = null;
        }
        modalImage.style.transform = "rotate(0deg)";
    } else {
        let modal = document.getElementById("success-modal");
        if (modal.style.display === "flex") {
            intervalId = setInterval(animateImage, 500);
        }
    }
}

// Register the click event listener
reduceMotionButton.addEventListener("click", reduceMotion);

/*** Form Handling ***
  
  Purpose:
  - When the user submits the RSVP form, the name and state they 
    entered should be added to the list of participants.

  When To Modify:
  - [ ] Project 6 (REQUIRED FEATURE)
  - [ ] Project 6 (STRETCH FEATURE) 
  - [ ] Project 7 (REQUIRED FEATURE)
  - [ ] Project 9 (REQUIRED FEATURE)
  - [ ] Any time between / after
***/

const rsvpButton = document.getElementById("rsvp-button");

const addParticipant = (person) => {

    const participant = document.createElement("p");

    participant.textContent = "🎟️ " + person.name + " (" + person.role + ") has RSVP'd.";

    const participantList = document.querySelector(".rsvp-participants");
    participantList.appendChild(participant);

    document.getElementById("rsvp-form").reset();
}

/*** Form Validation ***/

// Step 1: We actually don't need to select the form button again -- we already did it in the RSVP code above.

// Step 2: Write the callback function
const validateForm = (event) => {

  event.preventDefault();

  let containsErrors = false;

  var rsvpInputs = document.getElementById("rsvp-form").elements;

  let person = {
    name: rsvpInputs[0].value,
    email: rsvpInputs[1].value,
    role: rsvpInputs[2].value
  };

  // Loop through all inputs
  for (let i = 0; i < rsvpInputs.length; i++) {

    // Validate the value of each input
    if (Object.values(person)[i].length < 2) {
      containsErrors = true;
      rsvpInputs[i].classList.add("error");
    } else {
      rsvpInputs[i].classList.remove("error");
    }
  }

  // If no errors, add participant and clear fields
  if (containsErrors === false) {
    addParticipant(person);
    toggleModal(person);

    for (let i = 0; i < rsvpInputs.length; i++) {
        rsvpInputs[i].value = "";
    }
  }
}

// Step 3: Register the new event listener
rsvpButton.addEventListener("click", validateForm);

/*** Scroll Animations ***
  
  Purpose:
  - Use this starter code to add scroll animations to your website.

  When To Modify:
  - [ ] Project 8 (REQUIRED FEATURE)
  - [ ] Any time after
***/

// Step 1: Select all elements with the class 'revealable'.
let revealableContainers = document.querySelectorAll(".revealable");

// Step 2: Write function to reveal elements when they are in view.
const reveal = () => {
    for (let i = 0; i < revealableContainers.length; i++) {
        let current = revealableContainers[i];

        // Get current height of container and window
        let windowHeight = window.innerHeight;
        let topOfRevealableContainer = current.getBoundingClientRect().top;
        let revealDistance = parseInt(getComputedStyle(current).getPropertyValue('--reveal-distance'), 10);
        
        
        // If the container is within range, add the 'active' class to reveal
        if (topOfRevealableContainer < windowHeight - revealDistance) {
            current.classList.add("active");
        }
        // If the container is not within range, hide it by removing the 'active' class
        else { 
            current.classList.remove("active");
        }
    }
}

// Step 3: Whenever the user scrolls, check if any containers should be revealed
window.addEventListener("scroll", reveal);
reveal();

/*** Modal ***/
let intervalId = null;

const toggleModal = (person) => {
    let modal = document.getElementById("success-modal");
    let modalContent = document.getElementById("modal-text");

    // Show the modal
    modal.style.display = "flex";
    if (!document.body.classList.contains("reduce-motion")) {
      intervalId = setInterval(animateImage, 500);
    }

    // Display a personalized message
    modalContent.textContent = "Thanks for RSVPing, " + person.name + "! We can't wait to see you at the event!";
    // Hide the modal after 5 seconds
    setTimeout(() => {
      modal.style.display = "none";
      clearInterval(intervalId)
    }, 8000);
}

// Animation variables
let rotateFactor = 0;
let modalImage = document.getElementById("modal-image")

const animateImage = () => {
    rotateFactor = rotateFactor === -10 ? 10 : -10;

    modalImage.style.transform = `rotate(${rotateFactor}deg)`;
}

// Select the close button
const closeModalButton = document.getElementById("close-modal-button");

// Function to close the modal
const closeModal = () => {
    let modal = document.getElementById("success-modal");
    modal.style.display = "none";

    if (intervalId !== null) {
        clearInterval(intervalId);
        intervalId = null;
    }
}

// Register the click event listener
closeModalButton.addEventListener("click", closeModal);