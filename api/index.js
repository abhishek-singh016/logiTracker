const Express = require("express");
const path = require("path");
const dbConnection = require("./dbConnection");
const app = Express();
const cors = require("cors");
app.use(Express.json());
app.use(cors());

app.use("/api/v1", require("./router/routes"));

// Serve the built React app
const buildPath = path.join(__dirname, "..", "client", "build");
app.use(Express.static(buildPath));

// Must come AFTER the API routes so it doesn't swallow /api requests
app.get("*", (req, res) => {
  res.sendFile(path.join(buildPath, "index.html"));
});

// Render provides the port through the PORT environment variable
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  dbConnection();
  console.log(`My app is listening on port ${PORT}`);
});
