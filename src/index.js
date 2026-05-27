const express = require('express');
require('dotenv').config();
const app = express();
const ConnectDB = require('./config/DbConnect');
const cors = require('cors');
const BlogRouter = require('./routes/BlogRouter');
const UserRouter = require('./routes/UserRouter');

const PORT = 5000;

ConnectDB();
app.use(express.json());
app.use(cors());
app.use('/api/user', UserRouter);
app.use('/api/blog', BlogRouter);

app.listen(PORT, () => {
    console.log(`Server running at port ${PORT}`);
})