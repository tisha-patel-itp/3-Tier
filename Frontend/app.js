const express = require("express");
const axios = require("axios");

const app = express();

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));

// Internal Load Balancer IP
const BACKEND_URL = "http://10.0.2.6:3000";

app.get("/", (req, res) => {
    res.render("index");
});

app.post("/save", async (req, res) => {

    try {

        await axios.post(
            BACKEND_URL + "/task",
            {
                task: req.body.task
            }
        );

        res.send("<h2>Task Saved Successfully</h2><a href='/'>Go Back</a>");

    } catch (err) {

        console.log(err.message);

        res.send("<h2>Unable to save task.</h2>");

    }

});

app.listen(8080,"0.0.0.0", () => {

    console.log("Frontend running on Port 80");

});