function calculateBMI() {

    let weight =
        document.getElementById("weight").value;

    let height =
        document.getElementById("height").value;

    let result =
        document.getElementById("result");

    let progress =
        document.getElementById("progress");

    let tip =
        document.getElementById("tip");

    let card =
        document.getElementById("result-card");

    if (weight === "" || height === "") {

        alert("Please enter weight and height");

        return;
    }

    height = height / 100;

    let bmi =
        weight / (height * height);

    let category;
    let color;
    let healthTip;

    if (bmi < 18.5) {

        category = "Underweight";

        color = "#f1c40f";

        healthTip =
            "🍎 Eat nutritious foods and increase healthy calories.";

    } else if (bmi < 25) {

        category = "Normal Weight";

        color = "#2ecc71";

        healthTip =
            "🎉 Excellent! Maintain your healthy lifestyle.";

    } else if (bmi < 30) {

        category = "Overweight";

        color = "#e67e22";

        healthTip =
            "🚶 Regular exercise and balanced meals can help improve your BMI.";

    } else {

        category = "Obese";

        color = "#e74c3c";

        healthTip =
            "💪 Consider a structured fitness plan and healthier eating habits.";
    }

    result.innerHTML = `
        <h2>${bmi.toFixed(2)}</h2>
        <p>${category}</p>
    `;

    tip.innerHTML = healthTip;

    card.classList.add("show");

    let percentage =
        Math.min((bmi / 40) * 100, 100);

    progress.style.width =
        percentage + "%";

    progress.style.background =
        color;
}

function resetBMI() {

    document.getElementById("weight").value = "";

    document.getElementById("height").value = "";

    document.getElementById("result").innerHTML = "";

    document.getElementById("tip").innerHTML = "";

    document.getElementById("progress").style.width = "0%";

    document
        .getElementById("result-card")
        .classList.remove("show");
}