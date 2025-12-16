let menuVisibility = false;
const dropdownBody = document.querySelector("body");
const dropdownButton = document.querySelector("body>header>nav.dropdown>button");
dropdownButton.addEventListener("click", DropDown);

function DropDown(){
    if (menuVisibility == true){
        menuVisibility = false;
        dropdownBody.classList.add("visible");

    }
    else{
        menuVisibility = true;
        dropdownBody.classList.remove("visible");
    }
}