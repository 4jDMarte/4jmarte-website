const express = require("express");
const path = require("path");

const app = express();
const port = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(__dirname, { index: false, dotfiles: "ignore" }));

app.get("/", (_req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/insight", (_req, res) => {
    res.render("insight");
});


app.listen(port, () => {
    console.log(`4jMarte website listening on port ${port}`);
});
