import express from "express";
import dotenv from 'dotenv';
import {connectDB} from './config/db.js';
import TaskRoutes from './routes/task.route.js';
import cors from 'cors';
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use("/api/Task",TaskRoutes);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const isProduction = process.env.NODE_ENV === "production" || false;

if (isProduction) {
    const frontendPath = path.join(__dirname, "../frontend/dist");
    app.use(express.static(frontendPath));

    app.get("/*", (req, res) => {
        res.sendFile(path.resolve(frontendPath, "index.html"));
    });
}


app.listen(process.env.PORT||5000 , ()=>{
    connectDB();
    console.log(`Server running on port ${process.env.PORT || 5000}`);
});

