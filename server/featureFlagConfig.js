const featureFlagsConfig = {
  development: {
    projectA: {
      newUi: true,
      betaFeature: false,
    },
    projectB: {
      newUi: true,
      betaFeature: true,
    },
    projectC: {
      newUi: false,
      betaFeature: false,
    },
  },
  production: {
    projectA: {
      newUi: true,
      betaFeature: false,
    },
    projectB: {
      newUi: false,
      betaFeature: false,
    },
    projectC: {
      newUi: false,
      betaFeature: false,
    },
  },
};

module.exports = featureFlagsConfig;
