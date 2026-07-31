const express = require("express");
const pool = require("./db");

const app = express();

app.use(express.json());

// Create table automatically
async function initializeDatabase() {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS todos (
                id SERIAL PRIMARY KEY,
                task TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);

        console.log("Todos table is ready.");
    } catch (err) {
        console.error(err);
    }
}

initializeDatabase();

// Health Check
app.get("/", (req, res) => {
    res.send("Backend Running");
});

// Save Task
app.post("/task", async (req, res) => {

    try {

        const { task } = req.body;

        await pool.query(
            "INSERT INTO todos(task) VALUES($1)",
            [task]
        );

        res.json({
            success: true,
            message: "Task Saved"
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});

// Get All Tasks
app.get("/tasks", async (req, res) => {

    try {

        const result = await pool.query(
            "SELECT * FROM todos ORDER BY id DESC"
        );

        res.json(result.rows);

    } catch (err) {

        console.log(err);

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});

app.listen(3000, () => {

    console.log("Backend running on port 3000");

});