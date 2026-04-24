// =============================================
// TASK 1: Change button appearance when clicked
// =============================================
const bookButtons = document.querySelectorAll(".book-btn");

bookButtons.forEach((button) => {
  button.addEventListener("click", function () {
    // Toggle the 'clicked' class to change appearance
    this.classList.toggle("clicked");

    // Change button text based on state
    if (this.classList.contains("clicked")) {
      this.textContent = "✓ Ticket Added";
    } else {
      this.textContent = "Book Ticket";
    }
  });
});

// =============================================
// TASK 2: Show/Hide event details section
// =============================================
const toggleBtn = document.getElementById("toggleDetailsBtn");
const detailsPanel = document.getElementById("eventDetailsPanel");
let isDetailsVisible = false;

toggleBtn.addEventListener("click", function () {
  isDetailsVisible = !isDetailsVisible;

  if (isDetailsVisible) {
    detailsPanel.classList.add("visible");
    toggleBtn.textContent = "Hide Event Details";
    toggleBtn.classList.add("active");
  } else {
    detailsPanel.classList.remove("visible");
    toggleBtn.textContent = "Show Event Details";
    toggleBtn.classList.remove("active");
  }
});

// =============================================
// TASK 3 & 4: Booking form with validation
// =============================================
const bookingForm = document.getElementById("bookingForm");
const userNameInput = document.getElementById("userName");
const userEmailInput = document.getElementById("userEmail");
const eventSelectInput = document.getElementById("eventSelect");
const ticketCountInput = document.getElementById("ticketCount");
const successMessage = document.getElementById("successMessage");

// Validation function
function validateForm() {
  let isValid = true;

  // Reset error messages
  document.getElementById("userNameError").textContent = "";
  document.getElementById("userEmailError").textContent = "";
  document.getElementById("eventSelectError").textContent = "";
  document.getElementById("ticketCountError").textContent = "";

  // Validate Name
  if (userNameInput.value.trim() === "") {
    document.getElementById("userNameError").textContent = "Name is required";
    isValid = false;
  } else if (userNameInput.value.trim().length < 2) {
    document.getElementById("userNameError").textContent =
      "Name must be at least 2 characters";
    isValid = false;
  }

  // Validate Email
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (userEmailInput.value.trim() === "") {
    document.getElementById("userEmailError").textContent = "Email is required";
    isValid = false;
  } else if (!emailPattern.test(userEmailInput.value.trim())) {
    document.getElementById("userEmailError").textContent =
      "Please enter a valid email address";
    isValid = false;
  }

  // Validate Event Selection
  if (eventSelectInput.value === "") {
    document.getElementById("eventSelectError").textContent =
      "Please select an event";
    isValid = false;
  }

  // Validate Ticket Count
  if (ticketCountInput.value === "") {
    document.getElementById("ticketCountError").textContent =
      "Ticket count is required";
    isValid = false;
  } else if (ticketCountInput.value < 1 || ticketCountInput.value > 10) {
    document.getElementById("ticketCountError").textContent =
      "Please enter between 1 and 10 tickets";
    isValid = false;
  }

  return isValid;
}

// Form submission
bookingForm.addEventListener("submit", function (e) {
  e.preventDefault();

  if (validateForm()) {
    // Show success message
    successMessage.textContent = `✓ Booking confirmed! ${ticketCountInput.value} ticket(s) for "${eventSelectInput.value}" have been reserved.`;
    successMessage.style.display = "block";

    // Reset form after 2 seconds
    setTimeout(() => {
      bookingForm.reset();
      successMessage.textContent = "";
      successMessage.style.display = "none";
    }, 2000);
  }
});

// Real-time validation on input
userNameInput.addEventListener("blur", function () {
  if (this.value.trim() !== "" && this.value.trim().length >= 2) {
    document.getElementById("userNameError").textContent = "";
  }
});

userEmailInput.addEventListener("blur", function () {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (this.value.trim() !== "" && emailPattern.test(this.value.trim())) {
    document.getElementById("userEmailError").textContent = "";
  }
});

eventSelectInput.addEventListener("change", function () {
  if (this.value !== "") {
    document.getElementById("eventSelectError").textContent = "";
  }
});

ticketCountInput.addEventListener("blur", function () {
  if (this.value !== "" && this.value >= 1 && this.value <= 10) {
    document.getElementById("ticketCountError").textContent = "";
  }
});
