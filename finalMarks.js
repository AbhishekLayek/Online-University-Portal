// const express = require("express");
// const bodyParser = require("body-parser");
// const connection = require("./connection");
// const encoder = bodyParser.urlencoded({ extended: true });

// const app = express();
// app.use("/assets", express.static("assets"));

// app.get("/", function (req, res) {
//   res.sendFile(__dirname + "/finalMarks.html");
// });

// app.get("/getCollegeId/:facultyId", function (req, res) {
//   const facultyId = req.params.facultyId;

//   connection.query(
//     "SELECT College_Id FROM project.faculty WHERE Faculty_Id = ?",
//     [facultyId],
//     function (error, results, fields) {
//       if (error) {
//         console.error("Error fetching college ID:", error);
//         res.status(500).json({ error: "Internal Server Error" });
//         return;
//       }

//       const collegeId = results.length > 0 ? results[0].College_Id : null;
//       res.json({ collegeId });
//     }
//   );
// });


// app.get("/getSubjects/:facultyId/:semester", function (req, res) {
//   const facultyId = req.params.facultyId;
//   const semester = req.params.semester;

//   connection.query(
//     "SELECT fs.Subject_Id, s.Subject_Name " +
//     "FROM project.faculty_subject fs " +
//     "INNER JOIN project.subject s ON fs.Subject_Id = s.Subject_Id " +
//     "WHERE fs.Faculty_Id = ? AND s.Semester = ?",
//     [facultyId, semester],
//     function (error, results, fields) {
//       if (error) {
//         console.error("Error fetching subject IDs and names:", error);
//         res.status(500).json({ error: "Internal Server Error" });
//         return;
//       }

//       const subjects = results.map((result) => ({ id: result.Subject_Id, name: result.Subject_Name }));
//       res.json({ subjects });
//     }
//   );
// });




// app.get("/getStudents/:collegeId/:facultyId/:semester", function (req, res) {
//   const collegeId = req.params.collegeId;
//   const facultyId = req.params.facultyId;
//   const semester = req.params.semester;

//   connection.query(
//     "SELECT s.Student_Id, s.Student_Name, s.Admission_Year, " +
//     "CASE WHEN MONTH(CURDATE()) BETWEEN 1 AND 6 THEN (YEAR(CURDATE()) - s.Admission_Year) * 2 " +
//     "ELSE (YEAR(CURDATE()) - s.Admission_Year) * 2 + 1 END AS Current_Semester " +
//     "FROM project.student s " +
//     "INNER JOIN project.final_verification fv ON s.Student_Id = fv.Student_Id " +
//     "WHERE s.College_Id = ? AND s.Department_Id IN (SELECT Department_Id FROM project.faculty WHERE Faculty_Id = ?) AND fv.Semester = ?",
//     [collegeId, facultyId, semester],
//     function (error, results, fields) {
//       if (error) {
//         console.error("Error fetching student details:", error);
//         res.status(500).json({ error: "Internal Server Error" });
//         return;
//       }

//       const currentSemesterStudents = results.filter((result) => result.Current_Semester == semester);

//       const studentIds = currentSemesterStudents.map((result) => result.Student_Id);
//       res.json({ studentIds });
//     }
//   );
// });


// app.post("/", encoder, function (req, res) {
//   const collegeid = req.body.collegeid;
//   const facultyid = req.body.facultyid;
//   const subjectId = req.body.subjectId;
//   const examId = req.body.examId;

//   const studentMarks = [];
//   for (const key in req.body) {
//     if (key.startsWith("marks_")) {
//       const studentId = key.substring(6);
//       const marks = req.body[key];
//       studentMarks.push({ studentId, marks });
//     }
//   }

//   const insertPromises = studentMarks.map(({ studentId, marks }) => {
//     return new Promise((resolve, reject) => {
//       connection.query(
//         "INSERT INTO project.marks(College_Id, Student_Id, Subject_Id, Exam_Id, Marks) VALUES (?, ?, ?, ?, ?)",
//         [collegeid, studentId, subjectId, examId, marks],
//         function (error, result) {
//           if (error) {
//             console.error("Error inserting data:", error);
//             reject(error);
//           } else {
//             resolve(result);
//           }
//         }
//       );
//     });
//   });

//   Promise.all(insertPromises)
//     .then(() => {
//       res.redirect("http://localhost:7501");
//     })
//     .catch((error) => {
//       res.status(500).send("Internal Server Error");
//     });
// });

// app.listen(7001);


const express = require("express");
const bodyParser = require("body-parser");
const connection = require("./connection");
const encoder = bodyParser.urlencoded({ extended: true });

const app = express();
app.use("/assets", express.static("assets"));

app.get("/", function (req, res) {
  res.sendFile(__dirname + "/finalMarks.html");
});

app.get("/getCollegeId/:facultyId", function (req, res) {
  const facultyId = req.params.facultyId;

  connection.query(
    "SELECT College_Id FROM project.faculty WHERE Faculty_Id = ?",
    [facultyId],
    function (error, results, fields) {
      if (error) {
        console.error("Error fetching college ID:", error);
        res.status(500).json({ error: "Internal Server Error" });
        return;
      }

      const collegeId = results.length > 0 ? results[0].College_Id : null;
      res.json({ collegeId });
    }
  );
});

app.get("/getSubjects/:facultyId/:semester", function (req, res) {
  const facultyId = req.params.facultyId;
  const semester = req.params.semester;

  connection.query(
    "SELECT fs.Subject_Id, s.Subject_Name " +
    "FROM project.faculty_subject fs " +
    "INNER JOIN project.subject s ON fs.Subject_Id = s.Subject_Id " +
    "WHERE fs.Faculty_Id = ? AND s.Semester = ?",
    [facultyId, semester],
    function (error, results, fields) {
      if (error) {
        console.error("Error fetching subject IDs and names:", error);
        res.status(500).json({ error: "Internal Server Error" });
        return;
      }

      const subjects = results.map((result) => ({ id: result.Subject_Id, name: result.Subject_Name }));
      res.json({ subjects });
    }
  );
});

app.get("/getStudents/:collegeId/:facultyId/:semester", function (req, res) {
  const collegeId = req.params.collegeId;
  const facultyId = req.params.facultyId;
  const semester = req.params.semester;

  connection.query(
    "SELECT s.Student_Id, CONCAT(s.Student_Id, ' (', s.Student_Name, ')') AS Student_Info, s.Student_Name, s.Admission_Year, " +
    "CASE WHEN MONTH(CURDATE()) BETWEEN 1 AND 6 THEN (YEAR(CURDATE()) - s.Admission_Year) * 2 " +
    "ELSE (YEAR(CURDATE()) - s.Admission_Year) * 2 + 1 END AS Current_Semester " +
    "FROM project.student s " +
    "INNER JOIN project.final_verification fv ON s.Student_Id = fv.Student_Id " +
    "WHERE s.College_Id = ? AND s.Department_Id IN (SELECT Department_Id FROM project.faculty WHERE Faculty_Id = ?) AND fv.Semester = ?",
    [collegeId, facultyId, semester],
    function (error, results, fields) {
      if (error) {
        console.error("Error fetching student details:", error);
        res.status(500).json({ error: "Internal Server Error" });
        return;
      }

      const currentSemesterStudents = results.filter((result) => result.Current_Semester == semester);

      const studentInfo = currentSemesterStudents.map((result) => ({
        id: result.Student_Id,
        name: result.Student_Name,
        info: result.Student_Info
      }));
      res.json({ studentInfo });
    }
  );
});

app.post("/", encoder, function (req, res) {
  const collegeid = req.body.collegeid;
  const facultyid = req.body.facultyid;
  const subjectId = req.body.subjectId;
  const examId = req.body.examId;

  const studentMarks = [];
  for (const key in req.body) {
    if (key.startsWith("marks_")) {
      const studentId = key.substring(6);
      const marks = req.body[key];
      studentMarks.push({ studentId, marks });
    }
  }

  const insertPromises = studentMarks.map(({ studentId, marks }) => {
    return new Promise((resolve, reject) => {
      connection.query(
        "INSERT INTO project.marks(College_Id, Student_Id, Subject_Id, Exam_Id, Marks) VALUES (?, ?, ?, ?, ?)",
        [collegeid, studentId, subjectId, examId, marks],
        function (error, result) {
          if (error) {
            console.error("Error inserting data:", error);
            reject(error);
          } else {
            resolve(result);
          }
        }
      );
    });
  });

  Promise.all(insertPromises)
    .then(() => {
      res.redirect("http://localhost:7501");
    })
    .catch((error) => {
      res.status(500).send("Internal Server Error");
    });
});

app.listen(7001);
