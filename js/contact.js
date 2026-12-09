// palmiano

const form = document.getElementById("contact-form");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const messageError = document.getElementById("message-error");

const successMessage = document.getElementById("form-success");

function showError(input, errorElement, text) {
  errorElement.textContent = text;
  input.classList.add("input-error");
}

function clearError(input, errorElement) {
  errorElement.textContent = "";
  input.classList.remove("input-error");
}

function checkName() {
  const name = nameInput.value.trim();
  if (name === "") {
    showError(nameInput, nameError, "Please enter your name.");
    return false;
  }

  if (name.length < 2) {
    showError(nameInput, nameError, "Your name must be at least 2 letters.");
    return false;
  }

  clearError(nameInput, nameError);
  return true;
}

function checkEmail() {
  const email = emailInput.value.trim();

  if (email === "") {
    showError(emailInput, emailError, "Please enter your email.");
    return false;
  }

  if (!email.includes("@") || !email.includes(".")) {
    showError(
      emailInput,
      emailError,
      "Please enter a valid email, like name@example.com.",
    );
    return false;
  }

  clearError(emailInput, emailError);
  return true;
}

function checkMessage() {
  const message = messageInput.value.trim();

  if (message === "") {
    showError(messageInput, messageError, "Please enter your message.");
    return false;
  }

  if (message.length < 10) {
    showError(
      messageInput,
      messageError,
      "Your message must be at least 10 characters.",
    );
    return false;
  }

  clearError(messageInput, messageError);
  return true;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  successMessage.textContent = "";

  const nameIsOk = checkName();
  const emailIsOk = checkEmail();
  const messageIsOk = checkMessage();

  if (nameIsOk && emailIsOk && messageIsOk) {
    successMessage.textContent = "Thank you! Your message has been sent.";
    form.reset();
  }
});

nameInput.addEventListener("input", function () {
  if (nameError.textContent !== "") {
    checkName();
  }
});

emailInput.addEventListener("input", function () {
  if (emailError.textContent !== "") {
    checkEmail();
  }
});

messageInput.addEventListener("input", function () {
  if (messageError.textContent !== "") {
    checkMessage();
  }
});
