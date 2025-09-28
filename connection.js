// connection.js
const mysql = require("mysql");

const connection = mysql.createConnection({
  host: "localhost",
  database: "project",
  user: "root",
  password: "Abhi@1519",
});

connection.connect(function (error) {
  if (error) {
    throw error;
  } else {
    console.log("Mysql database is connected successfully");
  }
});

module.exports = connection;
