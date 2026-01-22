// const { defineConfig } = require("cypress");

// module.exports = defineConfig({
//   e2e: {
//     setupNodeEvents(on, config) {
//       // implement node event listeners here
//     },
//   },
// });

// const { defineConfig } = require("cypress");

// module.exports = defineConfig({
//   e2e: {
//     screenshotsFolder: "cypress/screenshots",
//     videosFolder: "cypress/videos",
//     screenshotOnRunFailure: true,
//     video: true,
//     videoCompression: 32,
//     retries: 1,
//     trashAssetsBeforeRuns: true,

//     reporter: "mochawesome",
//     reporterOptions: {
//       reportDir: "cypress/reports/html",
//       overwrite: false,
//       html: true,
//       json: false,
//       timestamp: "mmddyyyy_HHMMss"
//     }
//   }
// });


const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    screenshotsFolder: "cypress/screenshots",
    videosFolder: "cypress/videos",

    screenshotOnRunFailure: true,
    video: true,
    videoCompression: 32,
    retries: 1,
    trashAssetsBeforeRuns: true,

    reporter: "cypress-mochawesome-reporter",
    reporterOptions: {
      reportDir: "cypress/reports/html",
      overwrite: false,            // IMPORTANT
      html: true,
      json: true,                  // REQUIRED for HTML generation
      charts: true,
      reportPageTitle: "Cypress Automation Report",
      embeddedScreenshots: true,
      inlineAssets: true,          // REQUIRED for screenshots & videos
      saveAllAttempts: false,
    },

    setupNodeEvents(on, config) {
      require("cypress-mochawesome-reporter/plugin")(on);
      return config;
    }
  }
});


