import express from "express";
import routes from "./routes/routes";
const cors = require("cors");

const app = express();
const PORT = 3001;

app.use(express.json());
// Allow all origins (for development)
app.use(cors());
app.use("/api", routes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
