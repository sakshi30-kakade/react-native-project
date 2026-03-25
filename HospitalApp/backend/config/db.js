const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "hospital_db"
});

db.connect((err)=>{
  if(err){
    console.log("DB Error",err);
  } else {
    console.log("Database Connected");
  }
});

module.exports = db;