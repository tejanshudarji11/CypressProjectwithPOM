/// <reference types="cypress" />

/**
 * Custom Cypress Commands for the BDD Framework
 * These commands are available in all test files
 */

/**
 * Login command using cy.session() for session sharing
 * This command logs in once and caches the session across multiple spec files
 * 
 * @param {string} username - The username to login with
 * @param {string} password - The password to login with
 * 
 * Usage: cy.login('standard_user', 'secret_sauce')
 */
Cypress.Commands.add("login", (username, password) => {
  // Use session to cache the login session across tests
  const loginSession = () => {
    cy.visit("/");
    cy.get('[data-test="username"]').clear().type(username);
    cy.get('[data-test="password"]').clear().type(password);
    cy.get('[data-test="login-button"]').click();
    // Wait for the inventory page to load
    cy.url().should("include", "/inventory.html");
    cy.get(".inventory_list").should("be.visible");
  };

  // Use cy.session to cache the session
  cy.session([username, password], loginSession, {
    validate() {
      // Validate that the session is still valid
      cy.visit("/inventory.html");
      cy.url().should("include", "/inventory.html");
    },
  });
});

/**
 * Custom command to get element by data-test attribute
 */
Cypress.Commands.add("getByTestId", (testId) => {
  return cy.get(`[data-test="${testId}"]`);
});

/**
 * Custom command to logout
 */
Cypress.Commands.add("logout", () => {
  cy.get("#react-burger-menu-btn").click();
  cy.get("#logout_sidebar_link").click();
  cy.url().should("include", "/");
});

/**
 * Custom command to add a product to cart by name
 */
Cypress.Commands.add("addProductToCart", (productName) => {
  // Find the product by name and click the add to cart button
  cy.contains(".inventory_item", productName)
    .find(".btn_inventory")
    .click();
});

/**
 * Custom command to remove a product from cart by name
 */
Cypress.Commands.add("removeProductFromCart", (productName) => {
  cy.contains(".inventory_item", productName)
    .find(".btn_inventory")
    .click();
});
