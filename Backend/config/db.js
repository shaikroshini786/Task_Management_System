const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root",
    database: "task_management_system"
});

db.connect((err) => {
    if(err){
        console.log("Database Connection Failed");
        console.log(err);
    }
    else{
        console.log("Database Connected Successfully");
    }
});

module.exports = db;