// const express = require('express');
// const bodyParser = require('body-parser');
// const cookieParser = require('cookie-parser');
// const mysql = require('mysql');

// const app = express();
// const port = 1897;

// // MySQL database connection setup
// const connection = mysql.createConnection({
//   host: "localhost",
//   database: "project",
//   user: "root",
//   password: "payel1915",
// });

// connection.connect(function (error) {
//   if (error) {
//     console.error("Error connecting to MySQL database:", error);
//     throw error;
//   } else {
//     console.log("MySQL database is connected successfully");
//   }
// });

// // Use body-parser and cookie-parser middleware
// app.use(bodyParser.json());
// app.use(bodyParser.urlencoded({ extended: true }));
// app.use(cookieParser());

// // Set EJS as view engine
// app.set('view engine', 'ejs');

// // Define the route handler for fetching results
// app.get('/feachresult', async (req, res) => {
//     try {
//         const collegeId = req.cookies.collegeId; // Assuming collegeId is stored in cookies
//         const query = 'SELECT * FROM calculated_results WHERE College_Id = ? ORDER BY Department_Id LIMIT 10';

//         // Execute the query using the database connection
//         connection.query(query, [collegeId], (err, results) => {
//             if (err) {
//                 // Log any errors that occur during database connection or query execution
//                 console.error('Error fetching results:', err);
//                 return res.status(500).send('Internal Server Error');
//             }
            
//             if (results && results.length > 0) {
//                 // Render the 'feachresult' view with the fetched results
//                 res.render('feachresult', { results: results });
//             } else {
//                 // Handle the case when no results are found
//                 console.log('No results found for collegeId:', collegeId);
//                 res.render('feachresult', { results: [] }); // Render the template with an empty array
//             }
//         });
//     } catch (err) {
//         // Handle any unexpected errors
//         console.error('Error:', err);
//         res.status(500).send('Internal Server Error');
//     }
// });

// // Start the server
// app.listen(port, () => {
//   console.log(`Server is running on port ${port}`);
// });


const express = require('express');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const mysql = require('mysql');
const exceljs = require('exceljs'); // Import exceljs library

const app = express();
const port = 1897;

// MySQL database connection setup
const connection = mysql.createConnection({
  host: "localhost",
  database: "project",
  user: "root",
  password: "Abhi@1519",
});

connection.connect(function (error) {
  if (error) {
    console.error("Error connecting to MySQL database:", error);
    throw error;
  } else {
    console.log("MySQL database is connected successfully");
  }
});

// Use body-parser and cookie-parser middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());

// Set EJS as view engine
app.set('view engine', 'ejs');

// Define the route handler for fetching results
app.get('/feachresult', async (req, res) => {
    try {
        const collegeId = req.cookies.collegeId; // Assuming collegeId is stored in cookies
        const query = 'SELECT * FROM calculated_results WHERE College_Id = ? ORDER BY Department_Id LIMIT 10';

        // Execute the query using the database connection
        connection.query(query, [collegeId], (err, results) => {
            if (err) {
                // Log any errors that occur during database connection or query execution
                console.error('Error fetching results:', err);
                return res.status(500).send('Internal Server Error');
            }
            
            if (results && results.length > 0) {
                // Render the 'feachresult' view with the fetched results
                res.render('feachresult', { results: results });
            } else {
                // Handle the case when no results are found
                console.log('No results found for collegeId:', collegeId);
                res.render('feachresult', { results: [] }); // Render the template with an empty array
            }
        });
    } catch (err) {
        // Handle any unexpected errors
        console.error('Error:', err);
        res.status(500).send('Internal Server Error');
    }
});

// Define route for downloading data in Excel format
app.get('/downloadExcel', async (req, res) => {
    try {
        const collegeId = req.cookies.collegeId; // Assuming collegeId is stored in cookies
        const query = 'SELECT * FROM calculated_results WHERE College_Id = ? ORDER BY Department_Id';

        // Execute the query using the database connection
        connection.query(query, [collegeId], async (err, results) => {
            if (err) {
                // Log any errors that occur during database connection or query execution
                console.error('Error fetching results:', err);
                return res.status(500).send('Internal Server Error');
            }

            // Create a new Excel workbook
            const workbook = new exceljs.Workbook();
            const worksheet = workbook.addWorksheet('Results');

            // Add headers to the worksheet
            const headers = ['Student ID', 'Student Name', 'College ID', 'College Name', 'Department ID', 'Department Name', 'Total Exam Marks', 'Total Marks Obtained', 'Percentage', 'Result'];
            worksheet.addRow(headers);

            // Add data rows to the worksheet
            results.forEach(result => {
                const rowData = [result.Student_Id, result.Student_Name, result.College_Id, result.College_Name, result.Department_Id, result.Department_Name, result.Total_Exam_Marks, result.Total_Marks_Obtained, result.Percentage, result.Result];
                worksheet.addRow(rowData);
            });

            // Generate Excel file
            const excelBuffer = await workbook.xlsx.writeBuffer();

            // Set response headers for downloading the file
            res.setHeader('Content-Disposition', 'attachment; filename=results.xlsx');
            res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
            res.send(excelBuffer);
        });
    } catch (err) {
        // Handle any unexpected errors
        console.error('Error:', err);
        res.status(500).send('Internal Server Error');
    }
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
