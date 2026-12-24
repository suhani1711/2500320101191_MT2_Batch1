
const express = require("express");
const mongoose = require("mongoose");
const app = express();

app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/studentDB");

const Student = mongoose.model("Student", new mongoose.Schema({
    name: String,
    age: Number,
    course: String,
    branch: String
}));

app.post("/students", async (req, res) => {
    res.status(201).json(await Student.create(req.body));
});

app.get("/students", async (req, res) => {
    res.json(await Student.find());
});

app.put("/students/:id", async (req, res) => {
    const data = await Student.findByIdAndUpdate(
        req.params.id, { $set: req.body }, { new: true }
    );
    res.json(data || { message: "Not found" });
});

app.delete("/students/:id", async (req, res) => {
    const data = await Student.findByIdAndDelete(req.params.id);
    res.json(data ? { message: "Deleted" } : { message: "Not found" });
});

mongoose.connection.once("open", () => {
    app.listen(3000, () => console.log("Server running"));
});
