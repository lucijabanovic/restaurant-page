function displayMenu() {
    const content = document.querySelector("#content");
    const title = document.createElement("h1");

    content.innerHTML = '';

    title.textContent = "Menu";

    content.appendChild(title);
}

export default displayMenu;