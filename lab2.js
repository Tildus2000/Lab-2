let purple = true;

let button = document.getElementById("colorbutton");
let rubrik = document.getElementById("rubrik");

button.addEventListener("click", function () {
    if (purple) {
        rubrik.style.backgroundColor = "rgb(238, 130, 238)";
    } else {
        rubrik.style.backgroundColor = "rgb(230, 230, 250)";
    }
    purple = !purple;
});

