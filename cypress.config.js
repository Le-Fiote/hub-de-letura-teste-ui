const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:3000',
    projectId: "ij8xyv",
    video: true,

    setupNodeEvents(on, config) {
      return config
    },
  },
})