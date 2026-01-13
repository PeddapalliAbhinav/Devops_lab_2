document.getElementById("contactForm").addEventListener("submit", function (event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    let result = document.getElementById("result");

    if (name === "" || email === "" || message === "") {
        result.style.color = "red";
        result.innerHTML = "⚠ Please fill all the fields!";
    } else {
        result.style.color = "green";
        result.innerHTML = "✅ Message sent successfully!";
        alert("Thank you " + name + "! Your message has been sent.");

        document.getElementById("contactForm").reset();
    }
});
