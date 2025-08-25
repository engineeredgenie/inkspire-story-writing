import express from 'express';
import routes from './routes/index.js';
import {connectDB} from "./config/db.js";
import cors from 'cors';
import dotenv from 'dotenv'
import {globalErrorHandler, notFoundHandler} from "./utils/error-handler.js";
dotenv.config();

const app = express()
app.use(express.json())
app.use(cors())

const port = process.env.APP_PORT || 3000;

connectDB();

app.get('/health', (req, res) => {
    res.status(200).send('OK');
});

app.use('/api', routes)

app.use(notFoundHandler)
app.use(globalErrorHandler)

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
