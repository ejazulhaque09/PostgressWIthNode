import express from 'express';
import { connection } from './postgress/postgress.js'

const app = express();

const PORT = 5000;

app.listen(PORT, () => {
    console.log("Server Started");
})

connection();