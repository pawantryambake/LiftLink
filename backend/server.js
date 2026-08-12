const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send("Liftlink Backend is running!");
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});