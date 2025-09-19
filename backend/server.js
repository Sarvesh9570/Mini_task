import express from "express";
import connectdb from "./db.js";
import cors from "cors";
import router from "./routes/userRoutes.js";


const app = express();
connectdb();
const port = 5000;


app.use(cors());
app.use(express.json());

app.use(router);

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});







