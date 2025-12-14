function checkEligibility() {
    var age = document.getElementById("age").value;
    var experience = document.getElementById("experience").value;
    var result = document.getElementById("result");

    if (age >= 24 && experience >= 3) {
        result.innerText =  "✅  You are eligible for this role";
        result.style.color = "green";
    } else {
        result.innerText = "❌ You are not eligible for this role";
        result.style.color = "red";
    }
}


