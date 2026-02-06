function chenge() {
    let fn = document.getElementById("fn").value;
    let ln = document.getElementById("ln").value;
    let result = document.getElementById("result");
    result.innerHTML = `Hello ${fn} ${ln}`; 


}
let btn = document.getElementById("btn");
btn.addEventListener("click", chenge);
btn.addEventListener("mouseover", function () {
    console.log("Button Hovered");
}
);
