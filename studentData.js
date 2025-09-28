// const express = require('express');
// const mysql = require('mysql');
// const bodyParser = require('body-parser');
// const connection = require("./connection");

// const app = express();
// const port = 2788;


// // Use body-parser to parse incoming JSON requests
// app.use(bodyParser.json());
// app.use(bodyParser.urlencoded({ extended: true }));
// // Set EJS as view engine
// app.set('view engine', 'ejs');

// // Route to fetch data from MySQL and render it in a table
// app.get('/', (req, res) => {
//   const sql = 'SELECT * FROM student'; // Change 'student' to your table name

//   // Execute SQL query
//   connection.query(sql, (err, rows) => {
//     if (err) throw err;
//     res.render('studentData', { students: rows });
//   });
// });

// // Start server
// app.listen(port, () => {
//   console.log(`Server is running on http://localhost:${port}`);
// });


const express = require('express');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const connection = require("./connection");

const app = express();
const port = 2788;

// Use body-parser and cookie-parser middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());

// Set EJS as view engine
app.set('view engine', 'ejs');

// Route to fetch data from MySQL and render it in a table
app.get('/', (req, res) => {
  // Retrieve faculty ID from cookies
  const facultyId = req.cookies.facultyId;

  // Check if facultyId is available
  if (!facultyId) {
    return res.status(400).send('Faculty ID not provided in cookies.');
  }

  // SQL query to fetch faculty details based on faculty ID
  const facultySql = 'SELECT College_Id, Department_Id FROM faculty WHERE Faculty_Id = ?';

  // Execute SQL query to fetch faculty details
  connection.query(facultySql, [facultyId], (facultyErr, facultyRows) => {
    if (facultyErr) {
      console.error('Error fetching faculty details:', facultyErr);
      return res.status(500).send('Internal Server Error');
    }

    if (facultyRows.length === 0) {
      return res.status(404).send('Faculty not found.');
    }

    // Extract college ID and department ID from faculty details
    const { College_Id: collegeId, Department_Id: departmentId } = facultyRows[0];

    // SQL query to fetch students based on college ID and department ID
    const studentSql = 'SELECT * FROM student WHERE College_Id = ? AND Department_Id = ?';

    // Execute SQL query with parameters
    connection.query(studentSql, [collegeId, departmentId], (studentErr, studentRows) => {
      if (studentErr) {
        console.error('Error fetching student data:', studentErr);
        return res.status(500).send('Internal Server Error');
      }
      res.render('studentData', { students: studentRows });
    });
  });
});

// Start server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
