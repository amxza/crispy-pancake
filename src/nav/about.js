export function aboutContent() {
    const content = document.getElementById("content");
    content.textContent = ""

    const header = document.createElement("h3");
    header.textContent = "This is the About section";

    const p = document.createElement("p");
    p.textContent = "The End"

    content.appendChild(header);
    content.appendChild(p);
}