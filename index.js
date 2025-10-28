console.log("It's working")

let first = document.querySelectorAll(".group3 > h2[class='check']");
console.log(first);

first[0].setAttribute("style", "border-top: 5px solid red");