import './assets/styles/style.sass'
const dark = document.querySelector(".dark-bgc"),
    burger = document.querySelector(".burger"),
    menu = document.querySelector(".menu"),
    cancel = document.querySelector(".cancel")
function cancelBurger() {
    menu.style.left = "-100%";
    dark.style.display = "none"
}
burger.addEventListener("click", function () {
    menu.style.left = "0";
    dark.style.display = "block"
})
cancel.addEventListener("click", cancelBurger)
dark.addEventListener("click", cancelBurger)