const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');
const connection = require("./connection");

const app = express();
const port = 2012;


// Use body-parser to parse incoming JSON requests
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve HTML form
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/addDept.html');
});

// Handle form submission
app.post('/add_department', (req, res) => {
  const { Department_Id, Department_Name } = req.body;

  if (!Department_Id || !Department_Name) {
    return res.status(400).json({ error: 'Department_Id and Department_Name are required' });
  }

  const sql = 'INSERT INTO department (Department_Id, Department_Name) VALUES (?, ?)';
  connection.query(sql, [Department_Id, Department_Name], (err, result) => {
    if (err) {
      console.error('Error adding department: ' + err.stack);
      return res.status(500).json({ error: 'Internal Server Error' });
    }

    console.log('Department added with ID ' + result.insertId);
    res.status(200).json({ message: 'Department added successfully' });
  });
});

app.listen(port, () => {
  console.log(`Server is listening at http://localhost:${port}`);
});