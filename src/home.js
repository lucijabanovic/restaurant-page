function displayHome() {
    const content = document.querySelector("#content");
    const title = document.createElement("h1");

    content.innerHTML = '';

    title.textContent = "Home Page";

    content.appendChild(title);
}

export default displayHome;