export function homeContent() {
    const content = document.getElementById("content");
    content.textContent = "";

    const header = document.createElement("h3");

    header.textContent = "This is the Home Section";

    const p = document.createElement("p");

    p.textContent = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint quia nesciunt minus, tempore reprehenderit eum accusamus vel adipisci voluptas, non modi autem ad nemo labore? Dolore nesciunt pariatur molestiae minima"

    content.appendChild(header);
    content.appendChild(p);
}