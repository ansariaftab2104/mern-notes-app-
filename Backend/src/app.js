const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const app = express();
app.use(express.json());
const connectDb = require("./config/database");
const cors = require("cors")
app.use(cors({
  origin: "http://localhost:5173"
}))

connectDb();

const notesRoute = require("./routes/notes.route");

app.get("/", (req, res) => {
  res.send("Server is running...");
});

app.use("/notes", notesRoute);

module.exports = app;
