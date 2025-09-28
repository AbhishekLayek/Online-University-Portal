// Import necessary modules
const express = require("express");
const bodyParser = require("body-parser");
const mysql = require("mysql2/promise");
const path = require("path");

// Create Express app
const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

// Set view engine and views directory
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Serve static files (including HTML)
app.use(express.static(__dirname));

// MySQL Connection Pool
const connection = mysql.createPool({
  host: "localhost",
  database: "project",
  user: "root",
  password: "Abhi@1519",
});

// Route to show forgot password form
app.get("/forgot-password", (req, res) => {
  res.sendFile(path.join(__dirname, "forgot-password.html"));
});

// Route to handle password reset request
app.post("/reset-password", async (req, res) => {
  const userEmail = req.body.email;

  try {
    // Check if the email exists in the student table
    const [rows] = await connection.query(
      "SELECT * FROM register WHERE E_Mail = ?",
      [userEmail]
    );

    if (rows.length === 0) {
      return res.status(404).send("Email not found");
    }

    // Redirect to the password reset form with necessary parameters
    res.redirect(`/reset-password-form?email=${userEmail}`);
  } catch (error) {
    console.error("Error in /reset-password:", error);
    res.status(500).send("Internal Server Error");
  }
});

// Route to show password reset form
app.get("/reset-password-form", (req, res) => {
  const userEmail = req.query.email;
  res.render("reset-password-form", { email: userEmail });
});

// Route to handle password update
app.post("/update-password", async (req, res) => {
  const userEmail = req.body.email;
  const newPassword = req.body.password;

  try {
    // Log email and password for debugging
    console.log("Updating password for email:", userEmail);
    console.log("New password:", newPassword);

    // Update the password in the student_login table based on the email
    const result = await connection.query(
      "UPDATE project.register_login SET Password = ? WHERE Register_Id IN (SELECT Register_Id FROM project.register WHERE E_Mail = ?)",
      [newPassword, req.body.email]
    );

    // Check the result of the update operation
    if (result[0].affectedRows > 0) {
      // Password updated successfully
      // Commit the changes
      await connection.query("COMMIT");
      res.status(200).send("Password updated successfully");
    } else {
      // No rows were affected, indicating that the email was not found
      console.log("No rows affected. Email not found.");
      res.status(404).send("Email not found");
    }
  } catch (error) {
    // Rollback changes in case of an error
    await connection.query("ROLLBACK");
    console.error("Error in /update-password:", error);
    res.status(500).send("Internal Server Error");
  }
});

// Start the server
const port = 4252;
app.listen(port, () => {
  console.log(`Forgot Password Server is running at http://localhost:${port}`);
});
