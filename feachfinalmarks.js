const mysql = require('mysql');
const express = require('express');
const cookieParser = require('cookie-parser');
const app = express();
app.set('view engine', 'ejs'); // Set EJS as the view engine
app.use(cookieParser());

const connection = mysql.createConnection({
  host: "localhost",
  database: "project",
  user: "root",
  password: "Abhi@1519",
});

// Middleware to serve static files from the 'assets' directory
app.use(express.static('assets'));

// Function to fetch student's final marks based on the provided query
const fetchFinalMarks = (studentId, callback) => {
  const query = `SELECT subject.Subject_Id, subject.Subject_Name, marks.Exam_Id, marks.Marks 
                 FROM subject 
                 JOIN marks ON subject.Subject_Id = marks.Subject_Id 
                 WHERE marks.Student_Id = ? AND marks.Exam_Id = 'FE'`;
  connection.query(query, [studentId], (error, results) => {
    if (error) {
      return callback(error, null);
    }
    callback(null, results);
  });
};

// Route to fetch final marks for the logged-in student
app.get('/finalmarks', (req, res) => {
  const studentId = req.cookies.studentId; // Assuming the cookie containing student ID is named studentId
  if (!studentId) {
    return res.status(400).send('Student ID not found in cookies');
  }
  
  fetchFinalMarks(studentId, (error, finalMarks) => {
    if (error) {
      return res.status(500).send('Error fetching final marks');
    }
    // Assuming you're rendering the ejs file with fetched final marks
    res.render('feachfinalmarks', { finalMarks });
  });
});

const port = 1847;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
