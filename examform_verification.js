const express = require("express");
const path = require("path");
const connection = require("./connection");
const cookieParser = require('cookie-parser');
const app = express();

const port = 2060;
app.use("/assets", express.static("assets"));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Middleware to check if college is logged in and fetch college id from cookies
function checkCollegeLogin(req, res, next) {
    const collegeId = req.cookies.collegeId;
    if (!collegeId) {
        res.status(400).send("College Id is not set in cookies");
        return;
    }
    next();
}

// Fetch timestamp data for exam form verification
function fetchTimestamp() {
    return new Promise((resolve, reject) => {
        connection.query("SELECT * FROM examform_timestamp", (error, results) => {
            if (error) {
                reject(error);
            } else {
                resolve(results[0]); // Assuming there's only one row in timestamp table
            }
        });
    });
}

// Middleware to check if current timestamp is within range for exam form verification
async function checkTimestamp(req, res, next) {
    try {
        const timestamp = await fetchTimestamp();
        const currentTimestamp = new Date();
        const startingTime = new Date(timestamp.Starting_Time);
        const endingTime = new Date(timestamp.Ending_Time);
        const twoDaysAfterEnding = new Date(endingTime);
        twoDaysAfterEnding.setDate(endingTime.getDate() + 2); // Adding 2 days to the ending time

        if (currentTimestamp >= startingTime && currentTimestamp <= twoDaysAfterEnding) {
            next(); // Continue to next middleware or route
        } else {
            res.status(403).send("EXAMFORM VERIFICATION IS CURRENTLY CLOSED !");
        }
    } catch (error) {
        console.error("Error fetching timestamp:", error);
        res.status(500).send("Internal Server Error");
    }
}

// Middleware to fetch exam form data for the logged in college
function fetchExamFormData(req, res, next) {
    const collegeId = req.cookies.collegeId;
    connection.query("SELECT * FROM exam_form WHERE College_Id = ?", [collegeId], (error, results) => {
        if (error) {
            console.error("Error executing MySQL query:", error);
            res.status(500).send("Internal Server Error");
            return;
        }
        req.examForms = results;
        next();
    });
}

// Routes
app.get("/", checkCollegeLogin, checkTimestamp, fetchExamFormData, (req, res) => {
    res.render("examform_verification", { examForms: req.examForms });
});

// Submission route
app.post("/submit", checkCollegeLogin, fetchExamFormData, (req, res) => {
    const formData = req.body;
    const examsChecked = Array.isArray(formData.payment) ? formData.payment : [formData.payment];
    if (!req.examForms) {
        res.status(500).send("Error fetching exam form data");
        return;
    }
    // Iterate over each checked exam and insert into final_verification table
    examsChecked.forEach(examId => {
        // Extract subject data for the current exam from req.examForms
        const examData = req.examForms.find(exam => exam.Exam_Id === parseInt(examId));
        if (examData) {
            connection.query("INSERT INTO final_verification (Exam_Id, Student_Id, College_Id, Department_Id, Semester, Subject1, Subject2, Subject3, Subject4, Subject5, Subject6, Payment_Verification) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                [examData.Exam_Id, examData.Student_Id, examData.College_Id, examData.Department_Id, examData.Semester, examData.Subject1, examData.Subject2, examData.Subject3, examData.Subject4, examData.Subject5, examData.Subject6, 1],
                (error, results) => {
                    if (error) {
                        console.error("Error inserting data into final_verification:", error);
                        res.status(500).send("Error submitting data");
                        return;
                    }
                });
        }
    });
    res.send("Data submitted successfully");
});

app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});

module.exports = app;