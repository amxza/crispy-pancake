import menuImage from "../menu.png";

export function menuContent() {
    const content = document.getElementById("content");
    content.textContent = "";
    const header = document.createElement("h3");

    header.textContent = "This is the menu section"


    const image = document.createElement("img");
    image.src = menuImage;

    const p = document.createElement("p");
    p.textContent = "Lorem"

    content.appendChild(header);
    content.appendChild(image);
    content.appendChild(p);

}