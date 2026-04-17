const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'Live Server Demonstration For Devops CA02!' });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});