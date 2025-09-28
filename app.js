const { exec } = require('child_process');

// Function to run a Node.js file
function runFile(fileName) {
  const command = `node ${fileName}`;
  exec(command, (error, stdout, stderr) => {
    if (error) {
      console.error(`Error executing ${fileName}: ${error.message}`);
      return;
    }
    if (stderr) {
      console.error(`Error output from ${fileName}: ${stderr}`);
      return;
    }
    console.log(`Output from ${fileName}:`);
    console.log(stdout);
  });
}

// Run file1.js
runFile('loginstudent.js');
// Run file2.js
runFile('loginfac.js');
// Run file3.js
runFile('logincoll.js');
// Run file4.js
runFile('loginadmin.js');
// Run file5.js
runFile('marks.js');
// Run file6.js
runFile('finalMarks.js');
runFile('entrymarks.js');
runFile('finalentrymarks.js');
// Run file7.js
runFile('studentdetails.js');
// Run file8.js
runFile('facultydetails.js');
// Run file9.js
runFile('managestudent.js');
// Run file10.js
runFile('managefaculty.js');
// Run file11.js
runFile('changepass.js');
// Run file12.js
runFile('changepass_fac.js');
// Run file12.js
runFile('update.js');
// Run file13.js
runFile('updatefac.js');
// Run file14.js
runFile('loginregistrar.js');
// Run file15.js
runFile('tagfaculty.js');
// Run file16.js
runFile('forgotPasswordstu.js');
// Run file17.js
runFile('forgotPasswordfac.js');
// Run file18.js
runFile('forgotPasswordreg.js');
// Run file19.js
runFile('forgotPasswordadmin.js');
// Run file20.js
runFile('addDept.js');
// Run file21.js
runFile('addSubject.js');
// Run file21.js
runFile('addCollege.js');
// Run file21.js
runFile('studentData.js');
runFile('release_enrollment.js');
runFile('enrollment.js');
runFile('enrollment_correction.js');
runFile('editenrollment.js');
runFile('exam.js');
runFile('feachfinalmarks.js');
runFile('examform_verification.js');
runFile('enrollment_timestamp.js');
runFile('release_examform.js');
runFile('examform_timestamp.js');
runFile('resultcalculation.js');
runFile('result.js');
runFile('feachresult.js');
runFile('setinternalmarks_timestamp.js');
runFile('internalmarks_timestamp.js');
runFile('setfinalmarks_timestamp.js');
runFile('finalmarks_timestamp.js');