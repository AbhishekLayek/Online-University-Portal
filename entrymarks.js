
const express = require("express");
const mysql = require("mysql");
const pdf = require("html-pdf");
const path = require("path");
const connection = require("./connection");
const cookieParser = require("cookie-parser"); // Import cookie-parser
const app = express();
const port = 7500;

app.use("/assets", express.static("assets"));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser()); // Use cookie-parser middleware

// Express setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use((req, res, next) => {
    const facultyId = req.cookies.facultyId;
    if (facultyId) {
        // Pass facultyId to the request object for further use
        req.facultyId = facultyId;
        next();
    } else {
        res.status(401).send('Unauthorized');
    }
});

app.get('/', (req, res) => {
  // Retrieve faculty ID from the request object
  const facultyId = req.facultyId;

  // Use the facultyId in your query
  connection.query("SELECT * FROM project.marks INNER JOIN project.faculty_subject ON marks.Subject_Id=faculty_subject.Subject_Id WHERE faculty_subject.Faculty_Id=?",[facultyId], (error, results) => {
    if (error) throw error;

    // Separate data based on Exam_Id
    const exams = {};
    results.forEach(row => {
      if (!exams[row.Exam_Id]) {
        exams[row.Exam_Id] = [];
      }
      exams[row.Exam_Id].push(row);
    });

    res.render('entrymarks', { exams });
  });
});


// app.get("/edit/:Student_Id/:Exam_Id", (req, res) => {
//   const Student_Id = req.params.Student_Id;
//   const Exam_Id = req.params.Exam_Id;
//   connection.query(
//     "SELECT * FROM project.marks WHERE Student_Id = ? AND Exam_ID = ?",
//     [Student_Id, Exam_Id],
//     (err, results) => {
//       if (err) throw err;

//       res.render("edit", { data: results[0] });
//     }
//   );
// });
app.get("/edit/:Student_Id/:Subject_Id/:Exam_Id", (req, res) => {
  const Student_Id = req.params.Student_Id;
  const Subject_Id = req.params.Subject_Id;
  const Exam_Id = req.params.Exam_Id;

  connection.query(
    "SELECT * FROM project.marks WHERE Student_Id = ? AND Subject_Id = ? AND Exam_ID = ?",
    [Student_Id, Subject_Id, Exam_Id],
    (err, results) => {
      if (err) throw err;

      res.render("edit", { data: results[0] });
    }
  );
});

app.post("/update", (req, res) => {
  const { Student_Id, Subject_Id, Exam_Id, newMark } = req.body;

  connection.query(
    "UPDATE project.marks SET Marks = ? WHERE Student_Id = ? AND Subject_Id = ? AND Exam_Id = ?",
    [newMark, Student_Id, Subject_Id, Exam_Id],
    (err, results) => {
      if (err) throw err;

      console.log("Updated " + results.changedRows + " row(s)");
      res.redirect("/");
    }
  );
});


// app.get("/download/:examId", (req, res) => {
//   const examId = req.params.examId;
//   const facultyId = req.facultyId;
//   connection.query("SELECT * FROM project.marks INNER JOIN project.faculty_subject ON marks.Subject_Id=faculty_subject.Subject_Id WHERE faculty_subject.Faculty_Id=?",[facultyId], (error, results) => {
//     if (error) throw error;

//     // Assuming you have a template file named 'pdf.ejs'
//     res.render("pdf", { data: results, examId: examId }, (err, html) => {
//       if (err) throw err;

//       const pdfOptions = { format: "Letter" };

//       pdf.create(html, pdfOptions).toBuffer((err, buffer) => {
//         if (err) return res.status(500).send(err);

//         res.set({
//           "Content-Type": "application/pdf",
//           "Content-Disposition": `attachment; filename=your_data_exam_${examId}.pdf`,
//         });
//         res.send(buffer);
//       });
//     });
//   });
// });
app.get("/download/:examId", (req, res) => {
  const examId = req.params.examId;
  const facultyId = req.facultyId;

  // Query marks based on the requested examId
  connection.query("SELECT * FROM project.marks INNER JOIN project.faculty_subject ON marks.Subject_Id=faculty_subject.Subject_Id WHERE faculty_subject.Faculty_Id=? AND marks.Exam_Id=?", [facultyId, examId], (error, results) => {
    if (error) throw error;

    // Assuming you have a template file named 'pdf.ejs'
    res.render("pdf", { data: results, examId: examId }, (err, html) => {
      if (err) throw err;

      const pdfOptions = { format: "Letter" };

      pdf.create(html, pdfOptions).toBuffer((err, buffer) => {
        if (err) return res.status(500).send(err);

        res.set({
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment; filename=your_data_exam_${examId}.pdf`,
        });
        res.send(buffer);
      });
    });
  });
});


app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});