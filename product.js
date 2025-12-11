
//selecting side navbar ,menu bar toggle//

var menuicon = document.getElementById("menuicon")
var sideav = document.getElementById("sidenav")
var closenav = document.getElementById("close-nav")


menuicon.addEventListener("click", function () {
    sidenav.style.right = "0"
})

closenav.addEventListener("click", function () {
    sidenav.style.right = "-50%"
})


//search function//


var productcontainer = document.getElementById("product-container");
var search = document.getElementById("searchbar");

// Get all product divs inside the container
var productlist = productcontainer.querySelectorAll("div");

search.addEventListener("keyup", function(event) {
    var enteredvalue = event.target.value.toUpperCase();

    for (let count = 0; count < productlist.length; count++) {

        var productname = productlist[count]
            .querySelector("h1")
            .textContent
            .toUpperCase();

        if (productname.indexOf(enteredvalue) < 0) {
            productlist[count].style.display = "none";
        } else {
            productlist[count].style.display = "block";
        }
    }
});

 