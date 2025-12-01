import express from "express"
import dotenv from "dotenv"
import route from "./routes/userRoutes.js";

dotenv.config();

const app = express();
app.use(express.json());

app.use("/api/users", route)

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`server running on port: ${PORT}`)
});


