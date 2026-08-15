require("dotenv").config();

const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();




app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static("public"));



app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});




const db = mysql.createConnection({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});




db.connect((err) => {

    if (err) {
        console.error("Database connection failed:");
        console.error(err);
        return;
    }

    console.log("MySQL Connected Successfully");
});




app.post("/appointments", (req, res) => {

    const {
        patient_name,
        contact_number,
        mail,
        address,
        location,
        service_required,
        preferred_date,
        care_duration,
        additional_notes
    } = req.body;

    const sql = `
        INSERT INTO appointments
        (
            patient_name,
            contact_number,
            email,
            address,
            location,
            service_required,
            preferred_date,
            care_duration,
            additional_notes
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            patient_name,
            contact_number,
            email,
            address,
            location,
            service_required,
            preferred_date,
            care_duration,
            additional_notes
        ],
        (err, result) => {

            if (err) {
                console.error("Appointment Error:", err);

                return res.status(500).json({
                    success: false,
                    message: "Failed to save appointment"
                });
            }

            res.json({
                success: true,
                message: "Appointment saved successfully"
            });
        }
    );
});




app.post("/career", (req, res) => {

    const {
        fullName,
        phone,
        email,
        position,
        qualification,
        experience,
        about
    } = req.body;

    const sql = `
        INSERT INTO career_applications
        (
            full_name,
            phone,
            email,
            position,
            qualification,
            experience,
            about
        )
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            fullName,
            phone,
            email,
            position,
            qualification,
            experience,
            about
        ],
        (err, result) => {

            if (err) {
                console.error("Career Application Error:", err);

                return res.status(500).json({
                    success: false,
                    message: "Database Error"
                });
            }

            res.json({
                success: true,
                message: "Application Submitted"
            });
        }
    );
});



app.post("/api/feedback", (req, res) => {

    const {
        name,
        email,
        rating,
        message
    } = req.body;

    const sql = `
        INSERT INTO feedback
        (name, email, rating, message)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            name,
            email,
            rating,
            message
        ],
        (err, result) => {

            if (err) {
                console.error("Feedback Error:", err);

                return res.status(500).json({
                    success: false,
                    message: "Failed to save feedback"
                });
            }

            res.json({
                success: true,
                message: "Feedback submitted successfully"
            });
        }
    );
});




const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});