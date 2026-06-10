require("dotenv").config();

const express = require("express");
const cors = require("cors");

const repoRoutes = require("./routes/repoRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/repo", repoRoutes);

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});