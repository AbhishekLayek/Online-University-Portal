const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql');

const app = express();
const port = 3101;

// Create a connection to your MySQL database
const db = mysql.createConnection({
    host: "localhost",
    database: "project",
    user: "root",
    password: "Abhi@1519",
});

// Connect to the database
db.connect(err => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
        return;
    }
    console.log('Connected to MySQL database');
});

// Middleware to parse JSON and urlencoded data
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Endpoint to fetch faculty data based on departmentId and collegeId
app.get('/faculty/:departmentId/:collegeId', (req, res) => {
    const departmentId = req.params.departmentId;
    const collegeId = req.params.collegeId;
    const query = 'SELECT Faculty_Id, Faculty_Name FROM faculty WHERE Department_Id = ? AND College_Id = ?';
    db.query(query, [departmentId, collegeId], (error, results) => {
        if (error) {
            console.error('Error querying faculty:', error);
            res.status(500).json({ error: 'Internal Server Error' });
            return;
        }
        res.json(results);
    });
});


// Endpoint to fetch all subjects with department IDs, semester, and subject names
app.get('/subjects', (req, res) => {
    const query = 'SELECT Subject_Id, Subject_Name, Department_Id, Semester FROM subject';
    db.query(query, (error, results) => {
        if (error) {
            console.error('Error querying subjects:', error);
            res.status(500).json({ error: 'Internal Server Error' });
            return;
        }
        res.json(results);
    });
});


// Endpoint to save faculty_subject data
app.post('/saveFacultySubject', (req, res) => {
    const { facultyId, departmentId, subjectId } = req.body;

    // Check if the data already exists in the faculty_subject table
    const checkQuery = `
        SELECT * FROM faculty_subject WHERE Faculty_Id = ? AND Department_Id = ? AND Subject_Id = ?
    `;
    db.query(checkQuery, [facultyId, departmentId, subjectId], (error, results) => {
        if (error) {
            console.error('Error querying database:', error);
            res.status(500).json({ error: 'Internal Server Error' });
            return;
        }

        // If the data already exists, return a conflict error
        if (results.length > 0) {
            res.status(409).json({ error: 'Data already exists' });
            return;
        }

        // If the data doesn't exist, insert it into the faculty_subject table
        const insertQuery = `
            INSERT INTO faculty_subject (Faculty_Id, Department_Id, Subject_Id)
            VALUES (?, ?, ?)
        `;
        db.query(insertQuery, [facultyId, departmentId, subjectId], (error, results) => {
            if (error) {
                console.error('Error inserting data into database:', error);
                res.status(500).json({ error: 'Internal Server Error' });
                return;
            }

            // Send a response with the success message
            res.json({ success: true, message: 'Data inserted successfully' });
        });
    });
});

// Serve HTML file
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/tagfaculty.html');
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
