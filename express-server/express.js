import express from "express";
import appRoutes from "../app/index.js"; 
const app = express();
const port = 3000;

// middleware
app.use(express.json());

// use routes from app
app.use("/", appRoutes);

// start server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
