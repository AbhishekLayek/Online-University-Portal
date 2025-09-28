const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');
const connection = require("./connection");

const app = express();
const port = 2058;


// Use body-parser to parse incoming JSON requests
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve HTML form
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/addSubject.html');
});

// Handle form submission
app.post('/addSubject', (req, res) => {
  const { departmentId, subjectId, subjectName, yearLevel, semester } = req.body;

  const query = 'INSERT INTO subject (Department_Id, Subject_Id, Subject_Name, Year_Level, Semester) VALUES (?, ?, ?, ?, ?)';
  const values = [departmentId, subjectId, subjectName, yearLevel, semester];

  connection.query(query, values, (err, result) => {
    if (err) {
      console.error('Error inserting data: ', err);
      res.status(500).send('Internal Server Error');
    } else {
      console.log('Data inserted successfully!');
      res.status(200).json({ message: 'Subject added successfully' });
    }
  });
});

// Start the server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
