const express = require("express");
const path = require("path");

const app = express();

app.use(express.urlencoded({ extended: true }));

app.get("/api/products", (req, res) => {
    res.sendFile(path.join(__dirname,  "products.html"));
});

app.post("/api/products", (req, res) => {
    console.log(req.body);
    res.send("Product Added Successfully");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});