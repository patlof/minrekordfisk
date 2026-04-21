"use strict";

const btnNavEl = document.querySelector(".btn-mobile-nav");
const headerEl = document.querySelector(".header");

//Toggle menu
btnNavEl.addEventListener("click", function () {
  headerEl.classList.toggle("nav-open");
});

//Get year
const date = new Date();
const year = date.getFullYear();

//Set year to copyright
document.getElementById("year").textContent = year;
