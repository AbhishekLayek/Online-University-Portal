const express = require('express');
const mysql = require('mysql');
const connection = require("./connection");
const bodyParser = require('body-parser');
const app = express();
const port = 3111;

app.use("/assets", express.static("assets"));
app.use(express.urlencoded({ extended: true }));
// Set EJS as the view engine
app.set('view engine', 'ejs');

// Use bodyParser middleware to parse request bodies
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Define a route handler for the root URL ("/")
app.get('/', (req, res) => {
    // Redirect to the /calculate route to fetch and display the student data
    res.redirect('/calculate');
});

// Calculate total exam marks, total marks obtained, percentage, and result for each student
app.get('/calculate', (req, res) => {
    const sql = `
        SELECT 
            c.Student_Id, 
            c.Student_Name, 
            c.College_Id, 
            c.College_Name, 
            c.Department_Id, 
            c.Department_Name, 
            c.Total_Subjects * 100 AS Total_Exam_Marks,
            COALESCE(SUM(m.Total_Marks), 0) AS Total_Marks_Obtained,
            (COALESCE(SUM(m.Total_Marks), 0) / (c.Total_Subjects * 100)) * 100 AS Percentage
        FROM 
            calculate_total_subjects c
        LEFT JOIN 
            marks_report m ON c.Student_Id = m.Student_Id
        GROUP BY 
            c.Student_Id, 
            c.Student_Name, 
            c.College_Id, 
            c.College_Name, 
            c.Department_Id, 
            c.Department_Name,
            c.Total_Subjects;`;

    connection.query(sql, (err, result) => {
        if (err) {
            console.error("Error executing query:", err);
            return res.status(500).send("Error executing query");
        }

        // Calculate Pass/Fail based on Percentage
        result.forEach(student => {
            student.Result = student.Percentage >= 30 ? 'Pass' : 'Fail';
        });

        // Render the resultcalculation.ejs file with the 'students' data
        res.render('resultcalculation', { students: result });
    });
});

// Store the calculated data into a new table
app.post('/submit', (req, res) => {
    const students = req.body.students;
    const studentIds = students.map(student => student.Student_Id);
    
    // Check if any of the student IDs already exist in the table
    const selectSql = `SELECT Student_Id FROM calculated_results WHERE Student_Id IN (?)`;
    connection.query(selectSql, [studentIds], (selectErr, selectResult) => {
        if (selectErr) {
            console.error("Error checking for existing data:", selectErr);
            return res.status(500).send("Error checking for existing data");
        }

        const existingStudentIds = selectResult.map(row => row.Student_Id);

        // Filter out students whose IDs already exist in the table
        const newStudents = students.filter(student => !existingStudentIds.includes(student.Student_Id));
        
        if (newStudents.length === 0) {
            // No new students to insert
            return res.send("All data already exists in the table");
        }

        // Insert only the new students
        const values = newStudents.map(student => [
            student.Student_Id,
            student.Student_Name,
            student.College_Id,
            student.College_Name,
            student.Department_Id,
            student.Department_Name,
            student.Total_Exam_Marks,
            student.Total_Marks_Obtained,
            student.Percentage,
            student.Result // Changed from student.Grade to student.Result
        ]);

        const insertSql = `INSERT INTO calculated_results (Student_Id, Student_Name, College_Id, College_Name, Department_Id, Department_Name, Total_Exam_Marks, Total_Marks_Obtained, Percentage, Result) VALUES ?`;
        connection.query(insertSql, [values], (insertErr, insertResult) => {
            if (insertErr) {
                console.error("Error inserting data:", insertErr);
                return res.status(500).send("Error inserting data");
            }
            res.send("Data submitted successfully");
        });
    });
});

// Start server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
