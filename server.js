const express = require("express");
const sqlite = require("sqlite3");
const path = require("path");

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
const db = new sqlite.Database("students.db");
db.run('CREATE TABLE IF NOT EXISTS users(name TEXT,email TEXT,password TEXT)');

app.post("/register",function (req,res){
    let name = req.body.fullname;
    let email = req.body.email;
    let password = req.body.pass;
    db.run("INSERT INTO users VALUES(?,?,?)",[name,email,password]);
    res.send(`
        <h2>Registration Successful<h2>
        <a href="/">Go Home</a>
        `);
});

app.get("/",function (req,res){
    res.sendFile(__dirname + "/public_html/index.html");
});

app.listen(6060, function(){
    console.log("Server Running On Port 6060");
});
