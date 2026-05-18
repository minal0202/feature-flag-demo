const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3001;
const featureFlags = require("./featureFlagConfig.js");

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

app.use(cors());
app.use(express.json());

app.get("/api/feature-flags/:env/:project", (req, res) => {
  const { env, project } = req.params;
  const flags = featureFlags[env] && featureFlags[env][project];
  if (flags) {
    res.json(flags);
  } else {
    res.status(404).json({
      error:
        "Feature flags not found for the specified environment and project.",
    });
  }
});
