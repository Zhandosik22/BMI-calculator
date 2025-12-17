const express = require("express");
const app = express();
const PORT = 3000;

// middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// GET /
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

// POST /calculate-bmi
app.post("/calculate-bmi", (req, res) => {
    const weight = parseFloat(req.body.weight);
    const height = parseFloat(req.body.height);

    if (weight <= 0 || height <= 0) {
        return res.send(`
            <h2 style="color:red;">Invalid input</h2>
            <a href="/">Go back</a>
        `);
    }

    const bmi = weight / (height * height);
    let category = "";
    let color = "";

    if (bmi < 18.5) {
        category = "Underweight";
        color = "orange";
    } else if (bmi < 24.9) {
        category = "Normal";
        color = "green";
    } else if (bmi < 29.9) {
        category = "Overweight";
        color = "orange";
    } else {
        category = "Obese";
        color = "red";
    }

    res.send(`
        <div style="text-align:center; font-family:Arial;">
            <h1>BMI Result</h1>
            <p style="font-size:20px; color:${color};">
                Your BMI: ${bmi.toFixed(2)} <br>
                Category: ${category}
            </p>
            <a href="/">Calculate again</a>
        </div>
    `);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
