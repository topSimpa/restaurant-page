// menu.js
import "./menu.css";
import okrosoup from "./images/okro-soup.jpg";
import asun from "./images/asun.jpg";
import ricebeans from "./images/rice-beans.jpg";
import moimoi from "./images/moimoi.jpg";
import ponmo from "./images/ponmo.jpg";
import poundedyam from "./images/pounded-yam.jpg";
import titustew from "./images/titus-stew.jpeg";



const foodList = [
    {
        name: "Okro Soup",
        src: okrosoup,
        price: 1200,
    },
    {
        name: "Asun",
        src: asun,
        price: 3000,
    },
    {
        name: "Rice & Beans",
        src:  ricebeans,
        price: 2500,
    },
    {
        name: "MoiMoi",
        src: moimoi,
        price: 1000,
    },
    {
        name: "Ponmo",
        src: ponmo,
        price: 1800
    },
    {
        name: "Pounded Yam",
        src: poundedyam,
        price: 2000,
    },
    {
        name: "Titus Stew",
        src: titustew,
        price: 2500,
    }
]


export default function() {
    //create banner with order Now call to action
    const banner = document.createElement("div");
    const bannerContent = document.createElement("div");
    const bannerHeader = document.createElement("p");
    const bannerText = document.createElement("p");
    const button = document.createElement("button");

    bannerHeader.classList = "headers"
    bannerHeader.textContent = "Order Now";

    bannerText.id = "text"
    bannerText.textContent = 
        "Your favorite Nigerian meals, now just a few clicks away. \
        Browse, customize, and enjoy hot, fresh, and home-style";

    button.classList = "big-buttons";    
    button.textContent = "Order Now";

    bannerContent.classList = "banner-content";
    bannerContent.append(bannerHeader, bannerText, button);

    banner.id = "banner";
    banner.appendChild(bannerContent);

    //creating menu-section
    const menuSection = document.createElement("div");
    const menuContainer = document.createElement("div");
    const menuHeader = document.createElement("p");
    const searchButton = document.createElement("input");
    const menuList = document.createElement("li");

    menuHeader.classList = "headers";
    menuHeader.textContent = "Explore our menu";

    searchButton.id = "search"
    searchButton.placeholder = "Search...";


    //menu list of foods
    menuList.classList = "menu-list";
    
    for (const food of foodList) {
        const menuItem = document.createElement("div");
        const itemPicture = document.createElement("img");
        const itemName = document.createElement("p");
        const caption = document.createElement("div");
        const addButton = document.createElement("button");
        
        itemPicture.src = food.src;

        itemName.classList = "food-name";
        itemName.textContent = food.name;

        addButton.classList = "add-button";
        addButton.textContent = "Add to cart";

        caption.classList = "food-caption";
        caption.textContent = `#${food.price}`;
        caption.append(addButton);

        menuItem.classList = "menu-item";
        menuItem.append(itemPicture, itemName, caption);
        
        menuList.append(menuItem);
    }

    menuContainer.classList = "menu-container";
    menuContainer.append(menuHeader, searchButton, menuList);


    menuSection.classList = "menu-section";
    menuSection.append(menuContainer)
    
    const menu = document.createElement("div");
    menu.classList = "menu";

    menu.append(banner, menuSection);
    return menu;
}