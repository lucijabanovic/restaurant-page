import "./style.css";
import displayHome from "./home.js";
import displayAbout from "./about.js";
import displayMenu from "./menu.js";

const btns = document.querySelectorAll("button");
const slider = document.querySelector("#slider");

btns.forEach(btn => {
    btn.addEventListener("click", () => {
        let id = btn.getAttribute("id");

        btns.forEach(button => {
            button.classList.remove("active");
        });

        btn.classList.add("active");

        if (id == "home") {
            slider.classList.add("left");
            slider.classList.remove("right");
            slider.classList.remove("middle");
            displayHome();
        } else if (id == "menu") {
            slider.classList.add("middle");
            slider.classList.remove("left");
            slider.classList.remove("right");
            displayMenu();
        } else {
            slider.classList.add("right");
            slider.classList.remove("left");
            slider.classList.remove("middle");
            displayAbout();
        }
    });
});
