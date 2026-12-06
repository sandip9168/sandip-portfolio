let form = document.getElementById("contactForm");

form.addEventListener("submit",function (event) {
    event.preventDefault();

    let name = document.getElementById("name").value;

    document.getElementById("result").innerText = 
    "Thank you," + name + "! Message received.";

    form.reset();
})