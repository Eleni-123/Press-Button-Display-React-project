// generate a simple server with express
// that serves the static files in the build directory
// and listens on port 3000
const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
const PORT = process.env.PORT || 5000;
app.get("/", async (req, res) => {
  res.json(
    await fetch("https://jsonplaceholder.typicode.com/posts").then((r) =>
      r.json()
    )
  );
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
