// ***********************************************************
// This support file is loaded before the test files
// You can add your own global configurations here
// ***********************************************************

// Import commands
require("./commands");

// Global before hook - runs once before all tests
before(() => {
  cy.log("Starting Cypress + Cucumber BDD Automation Framework");
  cy.log("Using Page Object Model Design Pattern");
});

// Global configuration for Cypress
Cypress.on("uncaught:exception", (err, runnable) => {
  // Prevent Cypress from failing tests due to uncaught exceptions
  // that are not related to our application
  if (err.message.includes("ResizeObserver")) {
    return false;
  }
  return true;
});
