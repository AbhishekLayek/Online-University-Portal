const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql');
const ejs = require('ejs');
const connection = require("./connection");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.set('view engine', 'ejs'); // Set EJS as the template engine


// Serve static files from the 'public' directory
app.use(express.static('public'));

// New route for changing password
app.get('/change-password/:studentId', (req, res) => {
    const studentId = req.params.studentId;
    // Render the HTML form for changing the password using EJS
    res.render('change-password', { studentId });
});

app.post('/change-password', (req, res) => {
    const studentId = req.body.studentId;
    const newPassword = req.body.newPassword;

    if (!studentId || !newPassword) {
        return res.status(400).send('Missing studentId or newPassword');
    }

    // Implement the logic to update the password in the database
    const updateQuery = 'UPDATE project.student_login SET Password = ? WHERE Student_Id = ?';
    connection.query(updateQuery, [newPassword, studentId], (error, result) => {
        if (error) {
            console.error('Error updating password:', error);
            return res.status(500).send('Internal server error');
        }
        // Check if the password was updated successfully
        if (result.affectedRows > 0) {
            res.send(`<h1>Password updated successfully for Student ID: ${studentId}</h1>`);
        } else {
            res.status(404).send('Student not found');
        }
    });
});

app.listen(3025, () => {
    console.log('Server is running on port 3025');
});
