const fullName = document.querySelector("#name");
const mail = document.querySelector("#mail");
const pass = document.querySelector("#pass");
const conpass = document.querySelector("#conpass");
const nameError = document.querySelector("#name-error");
const mailError = document.querySelector("#mail-error");
const passError = document.querySelector("#pass-error");
const conpassError = document.querySelector("#conpass-error");
const success = document.querySelector("#success");

const namePattern = /^[A-Za-z]+ [A-Za-z]+$/;
const mailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
const passwordPattern = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

const form = document.querySelector(".form");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  let formIsValid = true;

  let fullNameValue = fullName.value.trim();
  let mailValue = mail.value.trim();
  let passValue = pass.value.trim();
  let conpassValue = conpass.value.trim();

  let nameIsValid = namePattern.test(fullNameValue);
  if (!fullNameValue) {
    nameError.textContent = "შეიყვანე სრული სახელი";
    formIsValid = false;
  } else if (!nameIsValid) {
    nameError.textContent = "შეიყვანე სწორი მეილი";
    formIsValid = false;
  }
  let mailIsValid = mailPattern.test(mailValue);
  if (!mailValue) {
    mailError.textContent = "ელ-ფოსტის ველი ცარიელია.";
    formIsValid = false;
  } else if (!mailIsValid) {
    mailError.textContent = "ელ-ფოსტის ფორმატი არასწორია.";
    formIsValid = false;
  }
  let passIsValid = passwordPattern.test(passValue);
  if (!passValue) {
    passError.textContent = "პაროლის ველი ცარიელია.";
    formIsValid = false;
  } else if (!passIsValid) {
    passError.textContent =
      "პაროლი უნდა იყოს მინ. 8 სიმბოლო და შეიცავდეს ასოსა და რიცხვს.";
    formIsValid = false;
  }
  let conpassIsValid = passValue === conpassValue;
  if (!conpassValue) {
    conpassError.textContent = "პაროლის გამეორების ველი ცარიელია.";
    formIsValid = false;
  } else if (passValue && !conpassIsValid) {
    conpassError.textContent = "პაროლები ერთმანეთს არ ემთხვევა.";
    formIsValid = false;
  }

  if (formIsValid) {
    success.textContent = "✅ რეგისტრაცია წარმატებით დასრულდა!";
    success.classList.remove("hidden");
    console.log("✅ ვალიდაცია წარმატებულია. მონაცემები მზადაა გაგზავნისთვის.");
    window.location.href = "./index.html";
  } else {
    console.log("❌ ვალიდაცია ვერ დასრულდა. შეამოწმეთ შეცდომები.");
  }
});
