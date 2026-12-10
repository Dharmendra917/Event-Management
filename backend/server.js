import app from "./src/app.js";
import { config } from "./src/config/config.js";
import { connectDB } from "./src/config/database.js";

//connect DB
connectDB();

app.listen(config.port, () => {
  console.log(`Server running on http://localhost:${config.port}`);
});
