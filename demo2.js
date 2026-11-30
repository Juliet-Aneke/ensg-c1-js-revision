const h1Element = document.getElementById("intro");

h1Element.innerHTML = `
    <p>Dom Manipulation</p>
    <p>Learning to work with the DOM is an essential skill in <strong>Web Development</strong></p>
`;

// Access
const anchorElement = document.querySelector(".link");
console.dir(anchorElement);
// anchorElement.href = "https://www.google.com";

// getAttribute()
const hrefValue = anchorElement.getAttribute("href");
console.log(hrefValue);

// setAttribute()
anchorElement.setAttribute("href", "https://www.instagram.com");
anchorElement.textContent = "Go to Instagram";

anchorElement.style.backgroundColor = "gold";
anchorElement.style.padding = "0.5rem 2rem";
anchorElement.style.fontWeight = "800";

// background-color 
// backgroundColor


// ========= Creating Elements in JavaScript ============
// 1. Create the element
const secondHeading = document.createElement("h2");

// 2. Configure the element
secondHeading.textContent = "Modifying Elements through JavaScript";
secondHeading.style.fontWeight = "900";

// 3. Attach to the DOM.
const containerElement = document.getElementById("container");
// document.body.append(secondHeading);
containerElement.prepend(secondHeading);

// ========== Event Handling ==========

const helloButton = document.getElementById("hello-btn");

const handleSayHello = () => {
    const userName = prompt("Enter your full name");
    alert(`Hello ${userName}! Welcome to JavaScript class.`);
}

// helloButton.addEventListener("click", handleSayHello);

helloButton.addEventListener("click", () => {
    handleSayHello();
});

const inputElement = document.getElementById("name");
inputElement.addEventListener("focus", () => {
    console.log("Element have gained focus");
});

inputElement.addEventListener("blur", () => {
    console.log("Element have lost focus");
});


const contactForm = document.getElementById("contact-form");
const fullNameInput = document.getElementById("fullname");
const emailInput = document.getElementById("email");

/* contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);

    // new FormData() is designed to work seamlessly with Object.fromEntries()
    console.log(Object.fromEntries(formData));
}); */


contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = {
        fullName: fullNameInput.value,
        email: emailInput.value
    }
    console.log((formData));
});
