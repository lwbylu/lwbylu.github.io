const myImage = document.querySelector("img");

myImage.addEventListener("click", () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "images/IMG_9666.jpg") {
    myImage.setAttribute("src", "images/IMG_9620.jpg");
  } else {
    myImage.setAttribute("src", "images/IMG_9666.jpg");
  }
});

let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setUserName() {
  const myName = prompt("Please enter your name.");
  localStorage.setItem("name", myName);
  myHeading.textContent = `Chilli Daniels is cool, ${myName}`;
}

if (!localStorage.getItem("name")) {
  setUserName();
} else {
  const storedName = localStorage.getItem("name");
  myHeading.textContent = `Chilli Daniels is cool, ${storedName}`;
}

myButton.addEventListener("click", () => {
  setUserName();
});