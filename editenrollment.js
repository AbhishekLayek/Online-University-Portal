const express = require("express");
const path = require("path");
const connection = require("./connection");
const cookieParser = require('cookie-parser');
const bodyParser = require('body-parser');
const app = express();

const port = 2052;
app.use("/assets", express.static("assets"));
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Edit route
app.get("/edit/:enrollmentId", (req, res) => {
    const enrollmentId = req.params.enrollmentId;
    connection.query(
        "SELECT * FROM project.enrollment WHERE Enrollment_Id = ?",
        [enrollmentId],
        (error, result) => {
            if (error) {
                console.error("Error fetching enrollment details:", error);
                res.status(500).send("Internal Server Error");
                return;
            }
            res.render("editenrollment", { enrollment: result[0] }); // Corrected the template name
        }
    );
});

// Update route
app.post("/update/:enrollmentId", (req, res) => {
    try {
        const enrollmentId = req.params.enrollmentId;
        const updatedEnrollment = req.body;

        connection.query(
            "UPDATE project.enrollment SET ? WHERE Enrollment_Id = ?",
            [updatedEnrollment, enrollmentId],
            (error, result) => {
                if (error) {
                    console.error("Error updating enrollment details:", error);
                    res.status(500).send("Internal Server Error: " + error.message);
                    return;
                }
                res.redirect("/");
            }
        );
    } catch (error) {
        console.error("Error in /update route:", error);
        res.status(500).send("Internal Server Error");
    }
});

app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});

module.exports = app;
