const form = document.getElementById("contactForm");
const error = document.getElementById("error");

form.addEventListener("submit", function(event){

  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("message").value.trim();

  // Empty field validation
  if(name === "" || email === "" || phone === "" || message === ""){
    error.innerText = "All fields are required!";
    return;
  }

  // Email validation
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if(!email.match(emailPattern)){
    error.innerText = "Enter a valid email!";
    return;
  }

  // Phone validation
  const phonePattern = /^[0-9]{10}$/;

  if(!phone.match(phonePattern)){
    error.innerText = "Enter a valid 10-digit phone number!";
    return;
  }

  error.style.color = "green";
  error.innerText = "Form submitted successfully!";
});