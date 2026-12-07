let form = document.getElementById("contactForm");

form.addEventListener("submit",function (event) {
    event.preventDefault();

    let name = document.getElementById("name").value;

    document.getElementById("result").innerText = 
    "Thank you," + name + "! Message received.";

    form.reset();
})

function calculateTotal(price,quantity) {
    return price * quantity;
}

let total = calculateTotal (500,3);

console.log("Total Price:",total);
