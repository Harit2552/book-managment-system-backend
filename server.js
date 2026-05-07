const express = require('express');
const connectDB = require('./db/db');
const router = require('./routes/bookRoutes');

const app = express();

const PORT = 3000;

connectDB();


app.use(express.json());
app.use(router);

app.listen(PORT, () => {
    console.log(`server is listening on port ${PORT}`);
})

app.get("/", (req, res) => {
    res.status(200).send("Hell0");
})