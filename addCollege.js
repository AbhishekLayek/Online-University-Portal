const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');
const connection = require("./connection");

const app = express();
const port = 2875;


// Use body-parser to parse incoming JSON requests
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve HTML page
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/addCollege.html');
});

// Handle form submission
app.post('/addCollege', (req, res) => {
    const { collegeName, address, state, city, pin, contactNo, email } = req.body;

    const query = 'INSERT INTO college (College_Name, Address, State, City, Pin, Contact_No, E_Mail) VALUES (?, ?, ?, ?, ?, ?, ?)';
    const values = [collegeName, address, state, city, pin, contactNo, email];

    connection.query(query, values, (err, result) => {
        if (err) {
            console.error('Error inserting into MySQL: ' + err.stack);
            res.send('Error occurred. Please try again.');
        } else {
            console.log('Inserted into MySQL with ID: ' + result.insertId);
            res.send('College added successfully!');
        }
    });
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
