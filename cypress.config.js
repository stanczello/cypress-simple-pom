const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://pamper-paws-planner.lovable.app/',
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
