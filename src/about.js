function displayAbout() {
    const content = document.querySelector("#content");
    const title = document.createElement("h1");

    content.innerHTML = '';

    title.textContent = "About Our Restaurant";

    content.appendChild(title);
}

export default displayAbout;