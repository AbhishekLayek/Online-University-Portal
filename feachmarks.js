// feachmarks.js
const express = require("express");

const router = express.Router();

module.exports = function(connection) {
  router.get("/marks", function (req, res) {
    const studentId = req.query.userid;

    // Fetch data for Exam_Id IE1
    connection.query(
      "SELECT subject.Subject_Id, subject.Subject_Name, marks.Exam_Id, marks.Marks FROM subject JOIN marks ON subject.Subject_Id = marks.Subject_Id WHERE marks.Student_Id = ? AND marks.Exam_Id = 'IE1'",
      [studentId],
      function (errorIE1, resultsIE1, fieldsIE1) {
        if (errorIE1) {
          console.error('Error fetching marks for IE1:', errorIE1);
          res.status(500).send('Internal Server Error');
        } else {
          // Fetch data for Exam_Id IE2
          connection.query(
            "SELECT subject.Subject_Id, subject.Subject_Name, marks.Exam_Id, marks.Marks FROM subject JOIN marks ON subject.Subject_Id = marks.Subject_Id WHERE marks.Student_Id = ? AND marks.Exam_Id = 'IE2'",
            [studentId],
            function (errorIE2, resultsIE2, fieldsIE2) {
              if (errorIE2) {
                console.error('Error fetching marks for IE2:', errorIE2);
                res.status(500).send('Internal Server Error');
              } else {
                // Render the EJS file with both sets of results
                res.render('feachmarks', { resultsIE1: resultsIE1, resultsIE2: resultsIE2 });
              }
            });
        }
      });
  });

  return router;
};
