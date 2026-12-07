const { defineConfig } = require('cypress')
const { allureCypress } =require ("allure-cypress/reporter");

module.exports = defineConfig({
  e2e: {
    
    baseUrl: 'http://localhost:3000',
    projectId: "ij8xyv",
    video: true,

    setupNodeEvents(on, config) {
            allureCypress(on, config, {
        resultsDir: "allure-results",
      });
      return config;
    },
  },
})