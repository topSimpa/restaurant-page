//index.js
console.log("welcome to Arasi");
import "./reset.css";
import "./styles.css";

import home from "./home.js";
import menu from "./menu.js";
import contactUs from "./contactUs.js"


const content = document.querySelector("div#content");
const navigation = document.querySelector("nav");
const homeButton = document.querySelector("button#home");


function changePage(button) {
    content.innerHTML = "";

    button.style.opacity = 0.6;
    
    if(button.id == "home") {
        content.append(home());
    } else if (button.id == "menu") {
        content.append(menu());
    } else if (button.id == "contact-us") {
        content.append(contactUs());
    }
}

navigation.addEventListener("click", 
    (event) => {
        const button = event.target.closest("button");
        if (!button) return;

        Array.from(navigation.children).forEach((btn) => {
            btn.style.opacity = 1;
        });

        changePage(button)
    }
)


// content.append(home());
homeButton.style.opacity = 0.6;
content.append(home());