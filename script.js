"use strict";

// VARIABLES
const themeIcon = document.querySelector(".title img");
const lightIcon = "images/icon-sun.svg";
const darkIcon = "images/icon-moon.svg";
let initialIcon = document.querySelector(".title img");
const body = document.querySelector("body");
const headImg = document.querySelector(".img img");
const lightHead = "images/bg-desktop-light.jpg";
const darkHead = "images/bg-desktop-dark.jpg";
const inputTask = document.querySelector("#input-task");
const taskContentContainer = document.querySelector(".tasks > .content");
const taskContainer = document.querySelector(".tasks");
const optionsBar = document.querySelector(".options-bar");
const completedOption = document.querySelector("#Completed");
const count = document.querySelector(".count");
let i = 1;

// FUNCTIONS
const insertTask = function () {
  const value = inputTask.value;
  taskContentContainer.insertAdjacentHTML(
    "afterbegin",
    `<div class="input input${i} user-input" id='text${i}'>
          <span>
           <img src="images/icon-check.svg" alt="" class='icon' data-text="text${i}">
          </span>
          <input type="text"  value= '${value}' >
          <img src="images/icon-cross.svg" alt="" class="close" data-target="input${i}">
    </div>`
  );

  return i++;
};

const counting = function () {
  const inputs = document.querySelectorAll(".user-input");
  let i = 1;

  if (inputs.length == 0) {
    count.textContent = `0 items left`;
  } else {
    inputs.forEach((el) => {
      count.textContent = `${i++} items left`;
    });
  }
};

// CHANGE THEME
themeIcon.addEventListener("click", function () {
  if (initialIcon.getAttribute("src") == lightIcon) {
    initialIcon.setAttribute("src", darkIcon);
    headImg.setAttribute("src", lightHead);
    body.classList.toggle("dark");
  } else {
    initialIcon.setAttribute("src", lightIcon);
    headImg.setAttribute("src", darkHead);
    body.classList.toggle("dark");
  }
});

// ADD TASK
inputTask.addEventListener("keydown", function (e) {
  if (e.key == "Enter" && inputTask.value !== "") {
    insertTask();
    inputTask.value = "";
    counting();
  }
});

// DELETE TASK
taskContentContainer.addEventListener("click", function (e) {
  counting()
  if (e.target.classList.contains("close")) {
    const target = e.target.dataset.target;
    document.querySelector(`.${target}`).remove();
  }

  if (e.target.classList.contains("icon")) {
    e.target.classList.toggle("check");

    const text = e.target.dataset.text;
    document.querySelector(`#${text}`).classList.toggle("text-bar");
  }
});

// OPTIONS SETTINGS
optionsBar.addEventListener("click", function (e) {
  if (e.target.classList.contains("option")) {
    document.querySelectorAll(".option").forEach(function (el) {
      el.classList.remove("active");
    });

    // ACTIVE STATE
    if (!e.target.classList.contains("clear")) e.target.classList.add("active");

    const inputs = document.querySelectorAll(".user-input");

    // COMPLETED
    if (e.target.classList.contains("Completed")) {
      inputs.forEach((el) => {
        if (!el.classList.contains("text-bar")) el.classList.add("hide");
        else el.classList.remove("hide");
      });
    }

    // ACTIVE
    if (e.target.classList.contains("Active")) {
      inputs.forEach((el) => {
        if (el.classList.contains("text-bar")) el.classList.add("hide");
        else el.classList.remove("hide");
      });
    }

    // ALL
    if (e.target.classList.contains("All")) {
      inputs.forEach((el) => {
        el.classList.remove("hide");
      });
    }

    // CLEAR COMPLETED
    if (e.target.classList.contains("clear")) {
      inputs.forEach((el) => {
        if (el.classList.contains("text-bar")) el.remove();
        counting();
      });
    }
  }
});
