let screen = document.getElementById("screen");
let butoon = document.querySelectorAll("button");
butoon.forEach(function (bt) {
  bt.addEventListener("click", function () {
    if (bt.innerText === "C") {
      screen.value = "";
    } else if (bt.innerText === "=") {
      screen.value = eval(screen.value);
    } else {
      screen.value += bt.innerText;
    }
  });
});
