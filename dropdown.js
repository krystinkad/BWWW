let menuVisibility = true;
const dropdownBody = document.getElementById("container");
const dropdownButton = document.getElementById("dropbt");
dropdownButton.addEventListener("click", DropDown);


function DropDown() {
    if (menuVisibility == true) {
        menuVisibility = false;
        dropdownBody.classList.add("visible");

    }
    else {
        menuVisibility = true;
        dropdownBody.classList.remove("visible");
    }
}