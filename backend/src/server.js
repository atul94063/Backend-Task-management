const express = require("express");
const app = express();
const PORT = 5000;

//Middleware
app.use(express.json());

// First API route
app.get("/api/hello", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Hello from Node.js backend!"
    });
});

//Start Server
app.listen(PORT, () =>{
    console.log(`Server running on port ${PORT}`);
})