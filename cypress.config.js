const { defineConfig } = require("cypress");
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const preprocessor = require("@badeball/cypress-cucumber-preprocessor/createBundler");
const createEsbuildPlugin = require("@badeball/cypress-cucumber-preprocessor/createEsbuildPlugin");

module.exports = defineConfig({
  e2e: {
    // Base URL for the test website
    baseUrl: "https://www.saucedemo.com",

    // Spec pattern - look for feature files in e2e folder
    specPattern: "cypress/e2e/**/*.feature",

    // Setup file for global configurations
    setupNodeEvents(on, config) {
      const cucumberPreprocessor = preprocessor({
        cucumberJson: {
          generateJson: true,
          outputFolder: "cypress/cucumber-json",
          filePrefix: "",
          fileSuffix: ".cucumber",
        },
       terserOptions: {
          compress: {
            drop_console: false,
          },
        },
      });

      on(
        "file:preprocessor",
        createBundler({
          plugins: [createEsbuildPlugin.default(cucumberPreprocessor)],
        })
      );

      // Return the config object
      return config;
    },

    // Environment variables for credentials
    env: {
      valid_username: "standard_user",
      valid_password: "secret_sauce",
      invalid_username: "locked_out_user",
      invalid_password: "wrong_password",
    },

    // Default viewport
    viewportWidth: 1280,
    viewportHeight: 720,

    // Video and screenshot settings
    video: false,
    screenshotOnRunFailure: true,
    trashAssetsBeforeRuns: true,
  },
});
