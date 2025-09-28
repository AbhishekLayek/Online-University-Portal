// const express = require('express');
// const mysql = require('mysql');
// const bodyParser = require('body-parser');
// const cookieParser = require('cookie-parser');

// const app = express();
// const port = 1057; // Change port number as needed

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
//   console.log('MySQL database connected successfully');
// });

// // Middleware
// app.use(bodyParser.urlencoded({ extended: true }));
// app.use(cookieParser());

// // Render the exam form
// app.get('/', (req, res) => {
//   // Retrieve the current timestamp
//   const currentTimestamp = new Date();

//   // Fetch exam form period from the database
//   const examFormPeriodSql = `SELECT * FROM examform_timestamp WHERE ? BETWEEN Starting_Time AND Ending_Time`;
//   db.query(examFormPeriodSql, currentTimestamp, (err, examFormPeriodResult) => {
//     if (err) {
//       console.error('Error fetching exam form period:', err);
//       return res.status(500).send('Error fetching exam form period');
//     }

//     // Check if exam form is open
//     if (examFormPeriodResult.length === 0) {
//       return res.send('Exam Form Portal Is Currently Closed');
//     }

//     const studentId = req.cookies.studentId;

//     // Fetch exam form data from the database using studentId
//     const examFormDataSql = `SELECT * FROM exam_form WHERE Student_Id = ?`;
//     db.query(examFormDataSql, studentId, (err, examFormDataResult) => {
//       if (err) {
//         console.error('Error fetching exam form data:', err);
//         return res.status(500).send('Error fetching exam form data');
//       }

//       // Check if exam form data exists for the student
//       const formSubmitted = examFormDataResult.length > 0;

//       // Fetch student details from the enrollment table using the studentId
//       const sql = `SELECT * FROM enrollment WHERE Student_Id = ?`;
//       db.query(sql, studentId, (err, enrollmentResult) => {
//         if (err) {
//             console.error('Error fetching enrollment data:', err);
//             return res.status(500).send('Error fetching enrollment data');
//         }
//         if (enrollmentResult.length === 0) {
//             return res.status(404).send('No enrollment data found for the student');
//         }

//         // Extract relevant data from the enrollment result
//         const { Student_Name, College_Id, College_Name, Department_Id, Department_Name, Semester } = enrollmentResult[0];

//         // Construct subjects array dynamically
//         const subjects = [];
//         for (let i = 1; i <= 6; i++) {
//             const subjectName = enrollmentResult[0][`Subject${i}`];
//             if (subjectName !== null) {
//                 subjects.push({ Subject_Id: i, Subject_Name: subjectName });
//             }
//         }

//         // Render the exam form with fetched data and submission status
//         res.render('exam', {
//             studentId,
//             studentName: Student_Name,
//             collegeId: College_Id,
//             collegeName: College_Name,
//             departmentId: Department_Id,
//             departmentName: Department_Name,
//             semester: Semester,
//             subjects: [subjects], // Wrap subjects array in another array
//             submitted: formSubmitted // Pass the submission status to the template
//         });
//       });
//     });
//   });
// });

// // Handle form submission
// app.post('/exam', (req, res) => {
//   const { studentId, studentName, collegeId, collegeName, departmentId, departmentName, semester, confirmCheckbox, ...subjects } = req.body;

//   // Check if the confirmation checkbox is checked
//   const confirm = confirmCheckbox === 'on';

//   // Flatten the subjects object into an array
//   const subjectValues = [];
//   for (let i = 1; i <= 6; i++) {
//       subjectValues.push(subjects[`subject${i}`] || null);
//   }

//   // Construct the SQL query to insert data into the exam_form table
//   const sqlValues = [studentId, studentName, collegeId, collegeName, departmentId, departmentName, semester, ...subjectValues, confirm];
//   const sql = `INSERT INTO exam_form (Student_Id, Student_Name, College_Id, College_Name, Department_Id, Department_Name, Semester, Subject1, Subject2, Subject3, Subject4, Subject5, Subject6, Confirm) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

//   // Execute the SQL query
//   db.query(sql, sqlValues, (err, result) => {
//       if (err) {
//           console.error('Error saving exam form data:', err);
//           return res.status(500).send('Error saving exam form data');
//       }
//       console.log('Exam form data saved');
//       res.cookie(`examSubmitted_${studentId}`, true); // Set a cookie to mark the exam form as submitted for this specific student
//       res.redirect('/'); // Redirect to the root URL
//   });
// });

// app.listen(port, () => {
//   console.log(`Server is running on port ${port}`);
// });


const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');

const app = express();
const port = 1057; // Change port number as needed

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
  console.log('MySQL database connected successfully');
});

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());

// Render the exam form
app.get('/', (req, res) => {
  // Retrieve the current timestamp
  const currentTimestamp = new Date();

  // Fetch exam form period from the database
  const examFormPeriodSql = `SELECT * FROM examform_timestamp WHERE ? BETWEEN Starting_Time AND Ending_Time`;
  db.query(examFormPeriodSql, currentTimestamp, (err, examFormPeriodResult) => {
    if (err) {
      console.error('Error fetching exam form period:', err);
      return res.status(500).send('Error fetching exam form period');
    }

    // Check if exam form is open
    if (examFormPeriodResult.length === 0) {
      return res.send('Exam Form Portal Is Currently Closed');
    }

    const studentId = req.cookies.studentId;

    // Fetch student details from the enrollment table using the studentId
    const sql = `SELECT * FROM enrollment WHERE Student_Id = ?`;
    db.query(sql, studentId, (err, enrollmentResult) => {
      if (err) {
          console.error('Error fetching enrollment data:', err);
          return res.status(500).send('Error fetching enrollment data');
      }
      if (enrollmentResult.length === 0) {
          return res.status(404).send('No enrollment data found for the student');
      }

      // Extract relevant data from the enrollment result
      const { Student_Name, College_Id, College_Name, Department_Id, Department_Name, Semester } = enrollmentResult[0];

      // Construct subjects array dynamically
      const subjects = [];
      for (let i = 1; i <= 6; i++) {
          const subjectName = enrollmentResult[0][`Subject${i}`];
          if (subjectName !== null) {
              subjects.push({ Subject_Id: i, Subject_Name: subjectName });
          }
      }

      // Check if the form has been submitted previously
      const submitted = req.cookies[`examSubmitted_${studentId}`] === 'true';

      // Render the exam form with fetched data and submission status
      res.render('exam', {
          studentId,
          studentName: Student_Name,
          collegeId: College_Id,
          collegeName: College_Name,
          departmentId: Department_Id,
          departmentName: Department_Name,
          semester: Semester,
          subjects: [subjects], // Wrap subjects array in another array
          submitted: submitted // Pass the submission status to the template
      });
    });
  });
});

// Handle form submission
app.post('/exam', (req, res) => {
  const { studentId, studentName, collegeId, collegeName, departmentId, departmentName, semester, confirmCheckbox, ...subjects } = req.body;

  // Check if the confirmation checkbox is checked
  const confirm = confirmCheckbox === 'on';

  // Flatten the subjects object into an array
  const subjectValues = [];
  for (let i = 1; i <= 6; i++) {
      subjectValues.push(subjects[`subject${i}`] || null);
  }

  // Construct the SQL query to insert data into the exam_form table
  const sqlValues = [studentId, studentName, collegeId, collegeName, departmentId, departmentName, semester, ...subjectValues, confirm];
  const sql = `INSERT INTO exam_form (Student_Id, Student_Name, College_Id, College_Name, Department_Id, Department_Name, Semester, Subject1, Subject2, Subject3, Subject4, Subject5, Subject6, Confirm) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  // Execute the SQL query
  db.query(sql, sqlValues, (err, result) => {
      if (err) {
          console.error('Error saving exam form data:', err);
          return res.status(500).send('Error saving exam form data');
      }
      console.log('Exam form data saved');
      res.cookie(`examSubmitted_${studentId}`, true); // Set a cookie to mark the exam form as submitted for this specific student
      res.redirect('/'); // Redirect to the root URL
  });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
