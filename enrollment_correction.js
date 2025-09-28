

// const express = require("express");
// const path = require("path");
// const connection = require("./connection");
// const cookieParser = require('cookie-parser');
// const excel = require('exceljs'); // Import ExcelJS library
// const app = express();

// const port = 2050;
// app.use("/assets", express.static("assets"));
// app.use(express.urlencoded({ extended: true }));
// app.use(cookieParser());

// app.set("views", path.join(__dirname, "views"));
// app.set("view engine", "ejs");

// let isDataLocked = false; // Flag to check if data is locked

// // Fetch timestamp data
// function fetchTimestamp() {
//     return new Promise((resolve, reject) => {
//         connection.query("SELECT * FROM timestamp", (error, results) => {
//             if (error) {
//                 reject(error);
//             } else {
//                 resolve(results[0]); // Assuming there's only one row in timestamp table
//             }
//         });
//     });
// }

// // Middleware to check if current timestamp is within range
// async function checkTimestamp(req, res, next) {
//     try {
//         const timestamp = await fetchTimestamp();
//         const currentTimestamp = new Date();
//         const startingTime = new Date(timestamp.Starting_Time);
//         const endingTime = new Date(timestamp.Ending_Time);
//         const twoDaysAfterEnding = new Date(endingTime);
//         twoDaysAfterEnding.setDate(endingTime.getDate() + 2); // Adding 2 days to the ending time

//         if (currentTimestamp >= startingTime && currentTimestamp <= twoDaysAfterEnding) {
//             next(); // Continue to next middleware or route
//         } else {
//             res.status(403).send("ENROLLMENT CORRECTION AND VERIFICATION IS CURRENTLY CLOSED !");
//         }
//     } catch (error) {
//         console.error("Error fetching timestamp:", error);
//         res.status(500).send("Internal Server Error");
//     }
// }

// // Routes
// app.get("/", checkTimestamp, (req, res) => {
//     const collegeId = req.cookies.collegeId;
//     if (!collegeId) {
//         res.status(400).send("College Id is not set in cookies");
//         return;
//     }
//     connection.query("SELECT * FROM project.enrollment WHERE College_Id = ?", [collegeId], (error, results) => {
//         if (error) {
//             console.error("Error executing MySQL query:", error);
//             res.status(500).send("Internal Server Error");
//             return;
//         }
//         res.render("enrollment_correction", { enrollments: results, isDataLocked: isDataLocked });
//     });
// });

// // Lock data route
// app.post("/lock", (req, res) => {
//     if (!isDataLocked) {
//         isDataLocked = true;
//         res.send("Enrollment data is now locked.");
//     } else {
//         res.status(403).send("Data is already locked.");
//     }
// });

// // Edit route
// app.get("/edit/:enrollmentId", checkTimestamp, (req, res) => {
//     const enrollmentId = req.params.enrollmentId;
//     connection.query(
//         "SELECT * FROM project.enrollment WHERE Enrollment_Id = ?",
//         [enrollmentId],
//         (error, result) => {
//             if (error) {
//                 console.error("Error fetching enrollment details:", error);
//                 res.status(500).send("Internal Server Error");
//                 return;
//             }
//             res.render("editenrollment", { enrollment: result[0] });
//         }
//     );
// });

// // Update route
// app.post("/update/:enrollmentId", checkTimestamp, (req, res) => {
//     try {
//         const enrollmentId = req.params.enrollmentId;
//         const updatedEnrollment = {
//             Student_Id: req.body.Student_Id,
//             Student_Name: req.body.Student_Name,
//             College_Id: req.body.College_Id,
//             College_Name: req.body.College_Name,
//             Department_Id: req.body.Department_Id,
//             Department_Name: req.body.Department_Name,
//             Semester: req.body.Semester,
//             Subject1: req.body.Subject1,
//             Subject2: req.body.Subject2,
//             Subject3: req.body.Subject3,
//             Subject4: req.body.Subject4,
//             Subject5: req.body.Subject5,
//             Subject6: req.body.Subject6
//         };
//         if (isDataLocked) {
//             res.status(403).send("Data is locked. Cannot make changes.");
//             return;
//         }
//         connection.query(
//             "UPDATE project.enrollment SET ? WHERE Enrollment_Id = ?",
//             [updatedEnrollment, enrollmentId],
//             (error, result) => {
//                 if (error) {
//                     console.error("Error updating enrollment details:", error);
//                     res.status(500).send("Internal Server Error: " + error.message);
//                     return;
//                 }
//                 res.redirect("/");
//             }
//         );
//     } catch (error) {
//         console.error("Error in /update route:", error);
//         res.status(500).send("Internal Server Error");
//     }
// });

// // Download route
// app.get("/download", checkTimestamp, (req, res) => {
//     connection.query("SELECT * FROM project.enrollment", (error, results) => {
//         if (error) {
//             console.error("Error executing MySQL query:", error);
//             res.status(500).send("Internal Server Error");
//             return;
//         }
//         const workbook = new excel.Workbook();
//         const worksheet = workbook.addWorksheet('Enrollments');

//         // Add headers
//         worksheet.addRow([
//             'Student Id', 'Student Name', 'College Id', 'College Name',
//             'Department Id', 'Department Name', 'Semester',
//             'Subject 1', 'Subject 2', 'Subject 3', 'Subject 4',
//             'Subject 5', 'Subject 6'
//         ]);

//         // Add data
//         results.forEach(result => {
//             worksheet.addRow([
//                 result.Student_Id, result.Student_Name, result.College_Id, result.College_Name,
//                 result.Department_Id, result.Department_Name, result.Semester,
//                 result.Subject1, result.Subject2, result.Subject3, result.Subject4,
//                 result.Subject5, result.Subject6
//             ]);
//         });

//         // Generate Excel file
//         workbook.xlsx.writeBuffer().then(buffer => {
//             res.setHeader('Content-Disposition', 'attachment; filename=Enrollments.xlsx');
//             res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
//             res.send(buffer);
//         }).catch(err => {
//             console.error("Error generating Excel file:", err);
//             res.status(500).send("Internal Server Error");
//         });
//     });
// });

// app.listen(port, () => {
//     console.log(`Server listening at http://localhost:${port}`);
// });

// module.exports = app;


// const express = require("express");
// const path = require("path");
// const connection = require("./connection");
// const cookieParser = require('cookie-parser');
// const excel = require('exceljs');
// const app = express();

// const port = 2050;
// app.use("/assets", express.static("assets"));
// app.use(express.urlencoded({ extended: true }));
// app.use(cookieParser());

// app.set("views", path.join(__dirname, "views"));
// app.set("view engine", "ejs");

// let isDataLocked = false; // Flag to check if data is locked
// let isDataVerified = false; // Flag to check if all data is verified

// // Fetch timestamp data
// function fetchTimestamp() {
//     return new Promise((resolve, reject) => {
//         connection.query("SELECT * FROM timestamp", (error, results) => {
//             if (error) {
//                 reject(error);
//             } else {
//                 resolve(results[0]); // Assuming there's only one row in timestamp table
//             }
//         });
//     });
// }

// // Middleware to check if current timestamp is within range
// async function checkTimestamp(req, res, next) {
//     try {
//         const timestamp = await fetchTimestamp();
//         const currentTimestamp = new Date();
//         const startingTime = new Date(timestamp.Starting_Time);
//         const endingTime = new Date(timestamp.Ending_Time);
//         const twoDaysAfterEnding = new Date(endingTime);
//         twoDaysAfterEnding.setDate(endingTime.getDate() + 2); // Adding 2 days to the ending time

//         if (currentTimestamp >= startingTime && currentTimestamp <= twoDaysAfterEnding) {
//             next(); // Continue to next middleware or route
//         } else {
//             res.status(403).send("ENROLLMENT CORRECTION AND VERIFICATION IS CURRENTLY CLOSED !");
//         }
//     } catch (error) {
//         console.error("Error fetching timestamp:", error);
//         res.status(500).send("Internal Server Error");
//     }
// }

// // Middleware to check if all data is verified
// function checkVerification(req, res, next) {
//     if (isDataVerified) {
//         next(); // Continue to next middleware or route
//     } else {
//         res.status(403).send("Data is not verified yet!");
//     }
// }

// // Routes
// app.get("/", checkTimestamp, (req, res) => {
//     const collegeId = req.cookies.collegeId;
//     if (!collegeId) {
//         res.status(400).send("College Id is not set in cookies");
//         return;
//     }
//     connection.query("SELECT * FROM project.enrollment WHERE College_Id = ?", [collegeId], (error, results) => {
//         if (error) {
//             console.error("Error executing MySQL query:", error);
//             res.status(500).send("Internal Server Error");
//             return;
//         }
//         res.render("enrollment_correction", { enrollments: results, isDataLocked: isDataLocked });
//     });
// });

// // Lock data route
// app.post("/lock", (req, res) => {
//     if (!isDataLocked) {
//         isDataLocked = true;
//         res.send("Enrollment data is now locked.");
//     } else {
//         res.status(403).send("Data is already locked.");
//     }
// });

// // Verify route
// app.post("/verify", (req, res) => {
//     // Logic to verify all entries
//     isDataVerified = true; // Assuming all entries are verified in one go
//     res.send("Enrollment data is now verified.");
// });

// // Download route with verification check
// app.get("/download", checkTimestamp, checkVerification, (req, res) => {
//     connection.query("SELECT * FROM project.enrollment", (error, results) => {
//         if (error) {
//             console.error("Error executing MySQL query:", error);
//             res.status(500).send("Internal Server Error");
//             return;
//         }
//         const workbook = new excel.Workbook();
//         const worksheet = workbook.addWorksheet('Enrollments');

//         // Add headers
//         worksheet.addRow([
//             'Student Id', 'Student Name', 'College Id', 'College Name',
//             'Department Id', 'Department Name', 'Semester',
//             'Subject 1', 'Subject 2', 'Subject 3', 'Subject 4',
//             'Subject 5', 'Subject 6'
//         ]);

//         // Add data
//         results.forEach(result => {
//             worksheet.addRow([
//                 result.Student_Id, result.Student_Name, result.College_Id, result.College_Name,
//                 result.Department_Id, result.Department_Name, result.Semester,
//                 result.Subject1, result.Subject2, result.Subject3, result.Subject4,
//                 result.Subject5, result.Subject6
//             ]);
//         });

//         // Generate Excel file
//         workbook.xlsx.writeBuffer().then(buffer => {
//             res.setHeader('Content-Disposition', 'attachment; filename=Enrollments.xlsx');
//             res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
//             res.send(buffer);
//         }).catch(err => {
//             console.error("Error generating Excel file:", err);
//             res.status(500).send("Internal Server Error");
//         });
//     });
// });

// app.listen(port, () => {
//     console.log(`Server listening at http://localhost:${port}`);
// });

// module.exports = app;


const express = require("express");
const path = require("path");
const connection = require("./connection");
const cookieParser = require('cookie-parser');
const excel = require('exceljs');
const app = express();

const port = 2050;
app.use("/assets", express.static("assets"));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// let isDataLocked = false; // Flag to check if data is locked
// let verifiedEnrollments = []; // Array to store verified enrollments

// // Middleware to check if all data is verified
// function checkVerification(req, res, next) {
//     if (isDataLocked) {
//         next(); // Continue to next middleware or route
//     } else {
//         res.status(403).send("Data is not locked yet!");
//     }
// }

// // Routes
// app.get("/", (req, res) => {
//     const collegeId = req.cookies.collegeId;
//     if (!collegeId) {
//         res.status(400).send("College Id is not set in cookies");
//         return;
//     }
//     connection.query("SELECT * FROM project.enrollment WHERE College_Id = ?", [collegeId], (error, results) => {
//         if (error) {
//             console.error("Error executing MySQL query:", error);
//             res.status(500).send("Internal Server Error");
//             return;
//         }
//         res.render("enrollment_correction", { enrollments: results, isDataLocked: isDataLocked });
//     });
// });

// // Lock data route
// app.post("/lock", (req, res) => {
//     if (!isDataLocked) {
//         isDataLocked = true;
//         verifiedEnrollments = req.body.verify || [];
//         res.send("Enrollment data is now locked.");
//     } else {
//         res.status(403).send("Data is already locked.");
//     }
// });
let isDataLocked = false; // Flag to check if data is locked
let verifiedEnrollments = []; 

// Middleware to check if all data is verified
function checkVerification(req, res, next) {
    if (isDataLocked) {
        next(); // Continue to next middleware or route
    } else {
        res.status(403).send("Data is not locked yet!");
    }
}

// Fetch timestamp data
function fetchTimestamp() {
    return new Promise((resolve, reject) => {
        connection.query("SELECT * FROM enrollment_timestamp", (error, results) => {
            if (error) {
                reject(error);
            } else {
                resolve(results[0]); // Assuming there's only one row in timestamp table
            }
        });
    });
}

// Middleware to check if current timestamp is within range
async function checkTimestamp(req, res, next) {
    try {
        const timestamp = await fetchTimestamp();
        const currentTimestamp = new Date();
        const startingTime = new Date(timestamp.Starting_Time);
        const endingTime = new Date(timestamp.Ending_Time);
        const twoDaysAfterEnding = new Date(endingTime);
        twoDaysAfterEnding.setDate(endingTime.getDate() + 2); // Adding 2 days to the ending time

        if (currentTimestamp >= startingTime && currentTimestamp <= twoDaysAfterEnding) {
            next(); // Continue to next middleware or route
        } else {
            res.status(403).send("ENROLLMENT CORRECTION AND VERIFICATION IS CURRENTLY CLOSED !");
        }
    } catch (error) {
        console.error("Error fetching timestamp:", error);
        res.status(500).send("Internal Server Error");
    }
}

// Routes
app.get("/", checkTimestamp, (req, res) => {
    const collegeId = req.cookies.collegeId;
    if (!collegeId) {
        res.status(400).send("College Id is not set in cookies");
        return;
    }
    connection.query("SELECT * FROM project.enrollment WHERE College_Id = ?", [collegeId], (error, results) => {
        if (error) {
            console.error("Error executing MySQL query:", error);
            res.status(500).send("Internal Server Error");
            return;
        }
        res.render("enrollment_correction", { enrollments: results, isDataLocked: isDataLocked });
    });
});

// // Lock data route
// app.post("/lock", (req, res) => {
//     if (!isDataLocked) {
//         isDataLocked = true;
//         res.send("Enrollment data is now locked.");
//     } else {
//         res.status(403).send("Data is already locked.");
//     }
// });
// // Lock data route
app.post("/lock", (req, res) => {
    if (!isDataLocked) {
        isDataLocked = true;
        verifiedEnrollments = req.body.verify || [];
        res.send("Enrollment data is now locked.");
    } else {
        res.status(403).send("Data is already locked.");
    }
});

// Edit route
app.get("/edit/:enrollmentId", checkTimestamp, (req, res) => {
    const enrollmentId = req.params.enrollmentId;
    connection.query(
        "SELECT * FROM project.enrollment WHERE Enrollment_Id = ?",
        [enrollmentId],
        (error, result) => {
            if (error) {
                console.error("Error fetching enrollment details:", error);
                res.status(500).send("Internal Server Error");
                return;
            }
            res.render("editenrollment", { enrollment: result[0] });
        }
    );
});

// Update route
app.post("/update/:enrollmentId", checkTimestamp, (req, res) => {
    try {
        const enrollmentId = req.params.enrollmentId;
        const updatedEnrollment = {
            Student_Id: req.body.Student_Id,
            Student_Name: req.body.Student_Name,
            College_Id: req.body.College_Id,
            College_Name: req.body.College_Name,
            Department_Id: req.body.Department_Id,
            Department_Name: req.body.Department_Name,
            Semester: req.body.Semester,
            Subject1: req.body.Subject1,
            Subject2: req.body.Subject2,
            Subject3: req.body.Subject3,
            Subject4: req.body.Subject4,
            Subject5: req.body.Subject5,
            Subject6: req.body.Subject6
        };
        if (isDataLocked) {
            res.status(403).send("Data is locked. Cannot make changes.");
            return;
        }
        connection.query(
            "UPDATE project.enrollment SET ? WHERE Enrollment_Id = ?",
            [updatedEnrollment, enrollmentId],
            (error, result) => {
                if (error) {
                    console.error("Error updating enrollment details:", error);
                    res.status(500).send("Internal Server Error: " + error.message);
                    return;
                }
                res.redirect("/");
            }
        );
    } catch (error) {
        console.error("Error in /update route:", error);
        res.status(500).send("Internal Server Error");
    }
});
// Download route with verification check
app.get("/download", checkVerification, (req, res) => {
    connection.query("SELECT * FROM project.enrollment WHERE Enrollment_Id IN (?)", [verifiedEnrollments], (error, results) => {
        if (error) {
            console.error("Error executing MySQL query:", error);
            res.status(500).send("Internal Server Error");
            return;
        }
        const workbook = new excel.Workbook();
        const worksheet = workbook.addWorksheet('Enrollments');

        // Add headers
        worksheet.addRow([
            'Student Id', 'Student Name', 'College Id', 'College Name',
            'Department Id', 'Department Name', 'Semester',
            'Subject 1', 'Subject 2', 'Subject 3', 'Subject 4',
            'Subject 5', 'Subject 6'
        ]);

        // Add data
        results.forEach(result => {
            worksheet.addRow([
                result.Student_Id, result.Student_Name, result.College_Id, result.College_Name,
                result.Department_Id, result.Department_Name, result.Semester,
                result.Subject1, result.Subject2, result.Subject3, result.Subject4,
                result.Subject5, result.Subject6
            ]);
        });

        // Generate Excel file
        workbook.xlsx.writeBuffer().then(buffer => {
            res.setHeader('Content-Disposition', 'attachment; filename=Enrollments.xlsx');
            res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
            res.send(buffer);
        }).catch(err => {
            console.error("Error generating Excel file:", err);
            res.status(500).send("Internal Server Error");
        });
    });
});


// // Fetch timestamp data
// function fetchTimestamp() {
//     return new Promise((resolve, reject) => {
//         connection.query("SELECT * FROM timestamp", (error, results) => {
//             if (error) {
//                 reject(error);
//             } else {
//                 resolve(results[0]); // Assuming there's only one row in timestamp table
//             }
//         });
//     });
// }

// // Middleware to check if current timestamp is within range
// async function checkTimestamp(req, res, next) {
//     try {
//         const timestamp = await fetchTimestamp();
//         const currentTimestamp = new Date();
//         const startingTime = new Date(timestamp.Starting_Time);
//         const endingTime = new Date(timestamp.Ending_Time);
//         const twoDaysAfterEnding = new Date(endingTime);
//         twoDaysAfterEnding.setDate(endingTime.getDate() + 2); // Adding 2 days to the ending time

//         if (currentTimestamp >= startingTime && currentTimestamp <= twoDaysAfterEnding) {
//             next(); // Continue to next middleware or route
//         } else {
//             res.status(403).send("ENROLLMENT CORRECTION AND VERIFICATION IS CURRENTLY CLOSED !");
//         }
//     } catch (error) {
//         console.error("Error fetching timestamp:", error);
//         res.status(500).send("Internal Server Error");
//     }
// }

// // Routes
// app.get("/", checkTimestamp, (req, res) => {
//     const collegeId = req.cookies.collegeId;
//     if (!collegeId) {
//         res.status(400).send("College Id is not set in cookies");
//         return;
//     }
//     connection.query("SELECT * FROM project.enrollment WHERE College_Id = ?", [collegeId], (error, results) => {
//         if (error) {
//             console.error("Error executing MySQL query:", error);
//             res.status(500).send("Internal Server Error");
//             return;
//         }
//         res.render("enrollment_correction", { enrollments: results, isDataLocked: isDataLocked });
//     });
// });
// // Edit route
// app.get("/edit/:enrollmentId", checkTimestamp, (req, res) => {
//     const enrollmentId = req.params.enrollmentId;
//     connection.query(
//         "SELECT * FROM project.enrollment WHERE Enrollment_Id = ?",
//         [enrollmentId],
//         (error, result) => {
//             if (error) {
//                 console.error("Error fetching enrollment details:", error);
//                 res.status(500).send("Internal Server Error");
//                 return;
//             }
//             res.render("editenrollment", { enrollment: result[0] });
//         }
//     );
// });

// // Update route
// app.post("/update/:enrollmentId", checkTimestamp, (req, res) => {
//     try {
//         const enrollmentId = req.params.enrollmentId;
//         const updatedEnrollment = {
//             Student_Id: req.body.Student_Id,
//             Student_Name: req.body.Student_Name,
//             College_Id: req.body.College_Id,
//             College_Name: req.body.College_Name,
//             Department_Id: req.body.Department_Id,
//             Department_Name: req.body.Department_Name,
//             Semester: req.body.Semester,
//             Subject1: req.body.Subject1,
//             Subject2: req.body.Subject2,
//             Subject3: req.body.Subject3,
//             Subject4: req.body.Subject4,
//             Subject5: req.body.Subject5,
//             Subject6: req.body.Subject6
//         };
//         if (isDataLocked) {
//             res.status(403).send("Data is locked. Cannot make changes.");
//             return;
//         }
//         connection.query(
//             "UPDATE project.enrollment SET ? WHERE Enrollment_Id = ?",
//             [updatedEnrollment, enrollmentId],
//             (error, result) => {
//                 if (error) {
//                     console.error("Error updating enrollment details:", error);
//                     res.status(500).send("Internal Server Error: " + error.message);
//                     return;
//                 }
//                 res.redirect("/");
//             }
//         );
//     } catch (error) {
//         console.error("Error in /update route:", error);
//         res.status(500).send("Internal Server Error");
//     }
// });
app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});

module.exports = app;
