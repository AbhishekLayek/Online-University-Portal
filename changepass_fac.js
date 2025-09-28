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
app.get('/change-password/:facultyId', (req, res) => {
    const facultyId = req.params.facultyId;
    // Render the HTML form for changing the password using EJS
    res.render('changepass_fac', { facultyId });
});

app.post('/change-password/:facultyId', (req, res) => {
    const facultyId = req.params.facultyId;
    const newPassword = req.body.newPassword;

    if (!newPassword) {
        return res.status(400).send('Missing newPassword');
    }

    // Implement the logic to update the password in the database
    const updateQuery = 'UPDATE faculty_login SET Password = ? WHERE Faculty_Id = ?';
    connection.query(updateQuery, [newPassword, facultyId], (error, result) => {
        if (error) {
            console.error('Error updating password:', error);
            return res.status(500).send('Internal server error');
        }
        // Check if the password was updated successfully
        if (result.affectedRows > 0) {
            res.send(`<h1>Password updated successfully for Faculty ID: ${facultyId}</h1>`);
        } else {
            res.status(404).send('Faculty not found');
        }
    });
});

app.listen(3026, () => {
    console.log('Server is running on port 3026');
});
