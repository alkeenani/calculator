let screen = document.getElementById("screen");
let butoon = document.querySelectorAll("button");

if (window.sessionStorage.getItem("screen val")) {
  screen.value = window.sessionStorage.getItem("screen val");
}
butoon.forEach(function (bt) {
  bt.addEventListener("click", function () {
    if (bt.innerText === "C") {
      screen.value = "";
    } else if (bt.innerText === "=") {
      screen.value = eval(screen.value);
    } else {
      screen.value += bt.innerText;
    }
    window.sessionStorage.setItem("screen val", screen.value);
  });
});
