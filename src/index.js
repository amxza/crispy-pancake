import "./styles.css"
import { homeContent } from "./nav/home.js";
import { menuContent } from "./nav/menu.js";
import { aboutContent } from "./nav/about.js";

const homeBtn = document.getElementById("home-btn");
const menuBtn = document.getElementById("menu-btn");
const aboutBtn = document.getElementById("about-btn")

homeBtn.addEventListener("click", homeContent);
menuBtn.addEventListener("click", menuContent);
aboutBtn.addEventListener("click", aboutContent);