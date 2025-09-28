// const express = require('express');
// const path = require('path');
// const mysql = require('mysql');
// const cookieParser = require('cookie-parser');

// const app = express();
// const port = 1224; // Change port number as needed

// // Set EJS as the view engine
// app.set('view engine', 'ejs');
// app.set('views', path.join(__dirname, 'views')); // Corrected views directory path

// // Database connection
// const db = mysql.createConnection({
//     host: 'localhost',
//     user: 'root',
//     password: 'payel1915',
//     database: 'project'
// });

// db.connect((err) => {
//     if (err) throw err;
//     console.log('MySQL database connected successfully');
// });

// // Middleware
// app.use(cookieParser());
// app.use(express.urlencoded({ extended: true }));

// // Function to calculate grade
// function calculateGrade(marks) {
//     if (marks >= 90) {
//         return 'A+';
//     } else if (marks >= 80) {
//         return 'A';
//     } else if (marks >= 70) {
//         return 'B+';
//     } 
//     else if (marks >= 60) {
//         return 'B';
        
//     } 
//     else if (marks >= 50) {
//       return 'C+';
      
//   }
//   else if (marks >= 40) {
//     return 'C';
    
// }
// else if (marks >= 30) {
//   return 'D+';
  
// }

//     else {
//         return 'F';
//     }
// }

// // Route to fetch data and render the page
// app.get('/result', (req, res) => {
//     const studentId = req.cookies.studentId; // Assuming you have studentId stored in cookies

//     // Fetch student information
//     const studentQuery = `SELECT * FROM calculated_results WHERE Student_Id = ?`;

//     db.query(studentQuery, [studentId], (err, studentResult) => {
//         if (err) {
//             console.error('Error fetching student data: ' + err.stack);
//             res.status(500).send('Error fetching student data');
//             return;
//         }

//         // Fetch subject marks
//         const marksQuery = `SELECT * FROM marks_report WHERE Student_Id = ?`;

//         db.query(marksQuery, [studentId], (err, marksResult) => {
//             if (err) {
//                 console.error('Error fetching marks data: ' + err.stack);
//                 res.status(500).send('Error fetching marks data');
//                 return;
//             }

//             // Render result.ejs template with data
//             res.render('result', { student: studentResult[0], marks: marksResult, calculateGrade: calculateGrade });
//         });
//     });
// });

// // Start server
// app.listen(port, () => {
//     console.log(`Server is running on port ${port}`);
// });
const express = require('express');
const path = require('path');
const mysql = require('mysql');
const cookieParser = require('cookie-parser');
const pdf = require('html-pdf');

const app = express();
const port = 1224; // Change port number as needed

// Set EJS as the view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views')); // Corrected views directory path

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
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

// Function to calculate grade
function calculateGrade(marks) {
    if (marks >= 90) {
        return 'A+';
    } else if (marks >= 80) {
        return 'A';
    } else if (marks >= 70) {
        return 'B+';
    } else if (marks >= 60) {
        return 'B';
    } else if (marks >= 50) {
        return 'C+';
    } else if (marks >= 40) {
        return 'C';
    } else if (marks >= 30) {
        return 'D+';
    } else {
        return 'F';
    }
}

// Route to fetch data and render the page
app.get('/result', (req, res) => {
    const studentId = req.cookies.studentId; // Assuming you have studentId stored in cookies

    // Fetch student information
    const studentQuery = `SELECT * FROM calculated_results WHERE Student_Id = ?`;

    db.query(studentQuery, [studentId], (err, studentResult) => {
        if (err) {
            console.error('Error fetching student data: ' + err.stack);
            res.status(500).send('Error fetching student data');
            return;
        }

        // Fetch subject marks
        const marksQuery = `SELECT * FROM marks_report WHERE Student_Id = ?`;

        db.query(marksQuery, [studentId], (err, marksResult) => {
            if (err) {
                console.error('Error fetching marks data: ' + err.stack);
                res.status(500).send('Error fetching marks data');
                return;
            }

            // Render result.ejs template with data
            res.render('result', { student: studentResult[0], marks: marksResult, calculateGrade: calculateGrade });
        });
    });
});

// Route to generate PDF
app.get('/generate-pdf', (req, res) => {
    const studentId = req.cookies.studentId; // Assuming you have studentId stored in cookies

    // Fetch student information
    const studentQuery = `SELECT * FROM calculated_results WHERE Student_Id = ?`;

    db.query(studentQuery, [studentId], (err, studentResult) => {
        if (err) {
            console.error('Error fetching student data: ' + err.stack);
            res.status(500).send('Error fetching student data');
            return;
        }

        // Fetch subject marks
        const marksQuery = `SELECT * FROM marks_report WHERE Student_Id = ?`;

        db.query(marksQuery, [studentId], (err, marksResult) => {
            if (err) {
                console.error('Error fetching marks data: ' + err.stack);
                res.status(500).send('Error fetching marks data');
                return;
            }

            // Render resultpdf.ejs template with data
            res.render('resultpdf', { resultData: studentResult[0], marks: marksResult, calculateGrade: calculateGrade }, (err, html) => {
                if (err) {
                    console.error('Error rendering PDF template: ' + err.stack);
                    res.status(500).send('Error rendering PDF template');
                    return;
                }

                // Generate PDF from HTML
                pdf.create(html).toStream((err, stream) => {
                    if (err) {
                        console.error('Error generating PDF: ' + err.stack);
                        res.status(500).send('Error generating PDF');
                        return;
                    }

                    // Set response headers for PDF
                    res.setHeader('Content-Type', 'application/pdf');
                    res.setHeader('Content-Disposition', 'attachment; filename=student_report.pdf');

                    // Stream the PDF to the response
                    stream.pipe(res);
                });
            });
        });
    });
});

// Start server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
