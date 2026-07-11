//contactUs.js
import "./contact-us.css";

export default function() {
    const contactUs = document.createElement("div");

    //contact-us page hero section
    const contactHero = document.createElement("div");
    const textContainer = document.createElement("div");
    const tagline = document.createElement("p");
    const details = document.createElement("p");
    const contactUsButton = document.createElement("button");
    const contacts = document.createElement("div");

    tagline.classList = "headers";
    tagline.textContent = 
        "Your Favorities, Hot, Fresh, \
        and Just a click Away";

    details.textContent = 
        "Questions? Orders? Feedback? Let's talk. \
        Whether it's a quick hello or a detailed \
        request, we're here to help - with care.";
    
    contactUsButton.classList = "big-buttons";
    contactUsButton.textContent = "Contact Us";

    textContainer.classList = "text-container";
    textContainer.append(tagline, details, contactUsButton);
    
    contactHero.classList = "hero";
    contactHero.append(textContainer, contacts)

    contactUs.classList = "contact-us"
    

    //form Section 
    const formSection = document.createElement("div");
    const formPrompt = document.createElement("p");
    const messageForm  = document.createElement("form");

    const name = document.createElement("input");
    const phone = document.createElement("input");
    const email = document.createElement("input");
    const message = document.createElement("textarea");
    const messageButton = document.createElement("button");

    formPrompt.id = "prompt";
    formPrompt.textContent = 
        "Got a question or feedback? \
        We're just a message away.";
    
    name.placeholder = "Name";
    phone.placeholder = "Phone";
    email.placeholder = "Email";
    message.placeholder = "Your Message";

    messageButton.classList = "big-buttons";
    messageButton.textContent = "Send your message";

    messageForm.append(name, phone, email, message, messageButton);

    formSection.classList = "form-section";
    formSection.append(formPrompt, messageForm);

    contactUs.append(contactHero, formSection);

    return contactUs;
}