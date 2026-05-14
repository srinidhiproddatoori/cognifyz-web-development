function changeColor() {
    const btn = document.getElementById("colorBtn");

    if (btn.style.backgroundColor === "red") {
        btn.style.backgroundColor = "green";
    } else {
        btn.style.backgroundColor = "red";
    }
}

function showGreeting() {
    const hour = new Date().getHours();
    let message;

    if (hour < 12) {
        message = "Good Morning!";
    } else if (hour < 18) {
        message = "Good Afternoon!";
    } else {
        message = "Good Evening!";
    }

    alert(message);
}

function addNumbers() {
    const num1 = parseFloat(document.getElementById("num1").value) || 0;
    const num2 = parseFloat(document.getElementById("num2").value) || 0;

    const sum = num1 + num2;

    document.getElementById("result").textContent =
        "Result: " + sum;
}