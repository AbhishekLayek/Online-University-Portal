// const express = require('express');
// const mysql = require('mysql');
// const bodyParser = require('body-parser');
// const cookieParser = require('cookie-parser');
// const connection = require("./connection");

// const app = express();
// const port = 1019; // Change port number as needed

// // Set EJS as the view engine
// app.set('view engine', 'ejs');
// app.set('views', __dirname + '/views');



// // Middleware
// app.use(bodyParser.urlencoded({ extended: true }));
// app.use(cookieParser());

// // Redirect root URL to the enrollment page if enrollment is open
// app.get('/', (req, res) => {
//   // Retrieve the current timestamp
//   const currentTimestamp = new Date();

//   // Fetch enrollment period from the database
//   const enrollmentPeriodSql = `SELECT * FROM timestamp WHERE ? BETWEEN Starting_Time AND Ending_Time`;
//   connection.query(enrollmentPeriodSql, currentTimestamp, (err, enrollmentPeriodResult) => {
//     if (err) {
//       console.error('Error fetching enrollment period:', err);
//       return res.status(500).send('Error fetching enrollment period');
//     }

//     // Check if enrollment is open
//     if (enrollmentPeriodResult.length === 0) {
//       return res.send('Enrollment is currently closed'); // Render a message indicating enrollment is closed
//     }

//     // Enrollment is open, redirect to enrollment page
//     res.redirect('/enrollment');
//   });
// });

// // Routes
// app.get('/enrollment', (req, res) => {
//   const studentId = req.cookies.studentId;
  
//   // Fetch student details from the database using the studentId
//   const studentSql = `SELECT * FROM studentdetails WHERE Student_Id = ?`;
//   connection.query(studentSql, studentId, (err, studentResult) => {
//     if (err) throw err;

//     // Check if student details are found
//     if (studentResult.length === 0) {
//       return res.status(404).send('Student details not found');
//     }

//     const { Student_Name, College_Id, College_Name, Department_Id, Department_Name, Semester } = studentResult[0];

//     // Fetch subjects based on the semester and department ID
//     const subjectsSql = `SELECT * FROM subject WHERE Semester = ? AND Department_Id = ?`;
//     connection.query(subjectsSql, [Semester, Department_Id], (err, subjectsResult) => {
//       if (err) throw err;

//       // Reorganize subjects into an array of arrays for rendering
//       const subjects = [];
//       for (let i = 0; i < subjectsResult.length; i += 6) {
//         subjects.push(subjectsResult.slice(i, i + 6));
//       }

//       // Render the enrollment form with student details and subjects
//       res.render('enrollment', { 
//         studentId: studentId,
//         studentName: Student_Name,
//         collegeId: College_Id,
//         collegeName: College_Name,
//         departmentId: Department_Id,
//         departmentName: Department_Name,
//         semester: Semester,
//         subjects: subjects
//       });
//     });
//   });
// });

// app.post('/enrollment', (req, res) => {
//   const { studentId, studentName, collegeId, collegeName, departmentId, departmentName, semester, ...subjects } = req.body;

//   // Flatten the subjects object into an array
//   const subjectValues = Object.values(subjects);

//   // Replace "on" values with null
//   const sanitizedSubjects = subjectValues.map(subject => subject === 'on' ? null : subject);

//   // Ensure that there are at least 6 subject values
//   while (sanitizedSubjects.length < 6) {
//     sanitizedSubjects.push(null);
//   }
  
//   // Construct the SQL query dynamically based on the number of subjects selected
//   let sql = `INSERT INTO enrollment (Student_Id, Student_Name, College_Id, College_Name, Department_Id, Department_Name, Semester`;
//   let placeholders = `(?, ?, ?, ?, ?, ?, ?`;
//   const values = [studentId, studentName, collegeId, collegeName, departmentId, departmentName, semester];
  
//   // Append subject columns and placeholders to the SQL query
//   for (let i = 0; i < 6; i++) {
//     sql += `, Subject${i + 1}`;
//     placeholders += ', ?';
//   }
//   sql += `) VALUES ${placeholders})`;

//   // Concatenate sanitized subject values to the values array
//   sanitizedSubjects.slice(0, 6).forEach((subject) => {
//     values.push(subject);
//   });

//   // Save enrollment data to the database
//   connection.query(sql, values, (err, result) => {
//     if (err) {
//       console.error('Error saving enrollment data:', err); // Log the error
//       return res.status(500).send('Error saving enrollment data: ' + err.message); // Send the error message to the client
//     }
//     console.log('Enrollment data saved');
//     res.send('Enrollment successful!');
//   });
// });

// // Start server
// app.listen(port, () => {
//   console.log(`Server is running at http://localhost:${port}`);
// });


// const express = require('express');
// const mysql = require('mysql');
// const bodyParser = require('body-parser');
// const cookieParser = require('cookie-parser');

// const app = express();
// const port = 1019; // Change port number as needed

// // Set EJS as the view engine
// app.set('view engine', 'ejs');
// app.set('views', __dirname + '/views');

// // Database connection
// const db = mysql.createConnection({
//   host: 'localhost',
//   user: 'root',
//   password: 'payel1915',
//   database: 'project'
// });

// db.connect((err) => {
//   if (err) throw err;
//   console.log('Mysql database is connected successfully');
// });

// // Middleware
// app.use(bodyParser.urlencoded({ extended: true }));
// app.use(cookieParser());

// // Redirect root URL to the enrollment page if enrollment is open
// app.get('/', (req, res) => {
//   // Retrieve the current timestamp
//   const currentTimestamp = new Date();

//   // Fetch enrollment period from the database
//   const enrollmentPeriodSql = `SELECT * FROM enrollment_timestamp WHERE ? BETWEEN Starting_Time AND Ending_Time`;
//   db.query(enrollmentPeriodSql, currentTimestamp, (err, enrollmentPeriodResult) => {
//     if (err) {
//       console.error('Error fetching enrollment period:', err);
//       return res.status(500).send('Error fetching enrollment period');
//     }

//     // Check if enrollment is open
//     if (enrollmentPeriodResult.length === 0) {
//       return res.send('ENROLLMENT IS CURRENTLY CLOSED');
//     }

//     // Enrollment is open, redirect to enrollment page
//     res.redirect('/enrollment');
//   });
// });

// // Routes
// app.get('/enrollment', (req, res) => {
//   const studentId = req.cookies.studentId;
  
//   // Fetch student details from the database using the studentId
//   const studentSql = `SELECT * FROM studentdetails WHERE Student_Id = ?`;
//   db.query(studentSql, studentId, (err, studentResult) => {
//     if (err) throw err;

//     // Check if student details are found
//     if (studentResult.length === 0) {
//       return res.status(404).send('Student details not found');
//     }

//     const { Student_Name, College_Id, College_Name, Department_Id, Department_Name, Semester } = studentResult[0];

//     // Fetch subjects based on the semester and department ID
//     const subjectsSql = `SELECT * FROM subject WHERE Semester = ? AND Department_Id = ?`;
//     db.query(subjectsSql, [Semester, Department_Id], (err, subjectsResult) => {
//       if (err) throw err;

//       // Reorganize subjects into an array of arrays for rendering
//       const subjects = [];
//       for (let i = 0; i < subjectsResult.length; i += 6) {
//         subjects.push(subjectsResult.slice(i, i + 6));
//       }

//       // Render the enrollment form with student details and subjects
//       res.render('enrollment', { 
//         studentId: studentId,
//         studentName: Student_Name,
//         collegeId: College_Id,
//         collegeName: College_Name,
//         departmentId: Department_Id,
//         departmentName: Department_Name,
//         semester: Semester,
//         subjects: subjects,
//         submitted: req.cookies[`enrollmentSubmitted_${studentId}`] || false // Check if the enrollment form has been submitted previously
//       });
//     });
//   });
// });

// app.post('/enrollment', (req, res) => {
//   const { studentId, studentName, collegeId, collegeName, departmentId, departmentName, semester, confirmCheckbox, ...subjects } = req.body;

//   // Check if the confirmation checkbox is checked
//   const confirm = confirmCheckbox === 'on';

//   // Flatten the subjects object into an array
//   const subjectValues = Object.values(subjects);

//   // Replace "on" values with null
//   const sanitizedSubjects = subjectValues.map(subject => subject === 'on' ? null : subject);

//   // Ensure that there are at least 6 subject values
//   while (sanitizedSubjects.length < 6) {
//     sanitizedSubjects.push(null);
//   }
  
//   // Construct the SQL query dynamically based on the number of subjects selected
//   let sql = `INSERT INTO enrollment (Student_Id, Student_Name, College_Id, College_Name, Department_Id, Department_Name, Semester`;
//   let placeholders = `(?, ?, ?, ?, ?, ?, ?`;
//   const values = [studentId, studentName, collegeId, collegeName, departmentId, departmentName, semester];
  
//   // Append subject columns and placeholders to the SQL query
//   for (let i = 0; i < 6; i++) {
//     sql += `, Subject${i + 1}`;
//     placeholders += ', ?';
//   }
//   sql += `) VALUES ${placeholders})`;

//   // Concatenate sanitized subject values to the values array
//   sanitizedSubjects.slice(0, 6).forEach((subject) => {
//     values.push(subject);
//   });

//   // Save enrollment data to the database
//   db.query(sql, values, (err, result) => {
//     if (err) {
//       console.error('Error saving enrollment data:', err); // Log the error
//       return res.status(500).send('Error saving enrollment data: ' + err.message); // Send the error message to the client
//     }
//     console.log('Enrollment data saved');
//     res.cookie(`enrollmentSubmitted_${studentId}`, true); // Set a cookie to mark the enrollment form as submitted for this specific student
//     res.redirect('/enrollment'); // Redirect to the enrollment page
//   });
// });

// // Start server
// app.listen(port, () => {
//   console.log(`Server is running at http://localhost:${port}`);
// });


const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');

const app = express();
const port = 1019; // Change port number as needed

// Set EJS as the view engine
app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');

// Database connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Abhi@1519',
  database: 'project'
});

db.connect((err) => {
  if (err) throw err;
  console.log('Mysql database is connected successfully');
});

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());

// Redirect root URL to the enrollment page if enrollment is open
app.get('/', (req, res) => {
  // Retrieve the current timestamp
  const currentTimestamp = new Date();

  // Fetch enrollment period from the database
  const enrollmentPeriodSql = `SELECT * FROM enrollment_timestamp WHERE ? BETWEEN Starting_Time AND Ending_Time`;
  db.query(enrollmentPeriodSql, currentTimestamp, (err, enrollmentPeriodResult) => {
    if (err) {
      console.error('Error fetching enrollment period:', err);
      return res.status(500).send('Error fetching enrollment period');
    }

    // Check if enrollment is open
    if (enrollmentPeriodResult.length === 0) {
      return res.send('ENROLLMENT IS CURRENTLY CLOSED');
    }

    // Enrollment is open, redirect to enrollment page
    res.redirect('/enrollment');
  });
});

// Routes
app.get('/enrollment', (req, res) => {
  const studentId = req.cookies.studentId;

  // Fetch enrollment status from the database using studentId
  const enrollmentStatusSql = `SELECT * FROM enrollment WHERE Student_Id = ?`;
  db.query(enrollmentStatusSql, studentId, (err, enrollmentStatusResult) => {
    if (err) {
      console.error('Error fetching enrollment status:', err);
      return res.status(500).send('Error fetching enrollment status');
    }

    // Check if enrollment data exists for the student
    const enrollmentExists = enrollmentStatusResult.length > 0;

    // Fetch student details from the database using the studentId
    const studentSql = `SELECT * FROM studentdetails WHERE Student_Id = ?`;
    db.query(studentSql, studentId, (err, studentResult) => {
      if (err) throw err;

      // Check if student details are found
      if (studentResult.length === 0) {
        return res.status(404).send('Student details not found');
      }

      const { Student_Name, College_Id, College_Name, Department_Id, Department_Name, Semester } = studentResult[0];

      // Fetch subjects based on the semester and department ID
      const subjectsSql = `SELECT * FROM subject WHERE Semester = ? AND Department_Id = ?`;
      db.query(subjectsSql, [Semester, Department_Id], (err, subjectsResult) => {
        if (err) throw err;

        // Reorganize subjects into an array of arrays for rendering
        const subjects = [];
        for (let i = 0; i < subjectsResult.length; i += 6) {
          subjects.push(subjectsResult.slice(i, i + 6));
        }

        // Render the enrollment form with student details and subjects
        res.render('enrollment', {
          studentId: studentId,
          studentName: Student_Name,
          collegeId: College_Id,
          collegeName: College_Name,
          departmentId: Department_Id,
          departmentName: Department_Name,
          semester: Semester,
          subjects: subjects,
          submitted: enrollmentExists // Check if the enrollment data exists for this student
        });
      });
    });
  });
});

app.post('/enrollment', (req, res) => {
  const { studentId, studentName, collegeId, collegeName, departmentId, departmentName, semester, confirmCheckbox, ...subjects } = req.body;

  // Check if the confirmation checkbox is checked
  const confirm = confirmCheckbox === 'on';

  // Flatten the subjects object into an array
  const subjectValues = Object.values(subjects);

  // Replace "on" values with null
  const sanitizedSubjects = subjectValues.map(subject => subject === 'on' ? null : subject);

  // Ensure that there are at least 6 subject values
  while (sanitizedSubjects.length < 6) {
    sanitizedSubjects.push(null);
  }
  
  // Construct the SQL query dynamically based on the number of subjects selected
  let sql = `INSERT INTO enrollment (Student_Id, Student_Name, College_Id, College_Name, Department_Id, Department_Name, Semester`;
  let placeholders = `(?, ?, ?, ?, ?, ?, ?`;
  const values = [studentId, studentName, collegeId, collegeName, departmentId, departmentName, semester];
  
  // Append subject columns and placeholders to the SQL query
  for (let i = 0; i < 6; i++) {
    sql += `, Subject${i + 1}`;
    placeholders += ', ?';
  }
  sql += `) VALUES ${placeholders})`;

  // Concatenate sanitized subject values to the values array
  sanitizedSubjects.slice(0, 6).forEach((subject) => {
    values.push(subject);
  });

  // Save enrollment data to the database
  db.query(sql, values, (err, result) => {
    if (err) {
      console.error('Error saving enrollment data:', err); // Log the error
      return res.status(500).send('Error saving enrollment data: ' + err.message); // Send the error message to the client
    }
    console.log('Enrollment data saved');
    res.cookie(`enrollmentSubmitted_${studentId}`, true); // Set a cookie to mark the enrollment form as submitted for this specific student
    res.redirect('/enrollment'); // Redirect to the enrollment page
  });
});

// Start server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
