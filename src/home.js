//home.js
import "./home.css"

export default function() {
        const home = document.createElement("div");
        const container = document.createElement("div");
        const tagline = document.createElement("p");
        const description = document.createElement("p");
        const button = document.createElement("button");


        //creating
        //<p id="tagline">The Home of Nigerian Cuisines</p>
        tagline.id = "tagline";
        tagline.textContent = "The Home of Nigerian Cuisines";

        //creating
        //<p id="description">from Egusi to White Soup...<p>
        description.id = "description";
        description.textContent = 
                "from Egusi to White Soup, masa to akara \
                enjoy authentic Nigeria dishes \
                served with heart, in spaces that feel like home";

        //creating
        // <button>Menu</button>
        button.textContent = "Menu";

        container.classList = "container";
        container.append(tagline, description, button);

        home.classList = "home";
        home.append(container);

        return home;
}
