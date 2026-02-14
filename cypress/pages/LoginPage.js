/**
 * LoginPage - Page Object Model for Login functionality
 * Contains all locators and action methods for the login page
 */
class LoginPage {
  // Locators
  usernameInput = '[data-test="username"]';
  passwordInput = '[data-test="password"]';
  loginButton = '[data-test="login-button"]';
  errorMessage = '[data-test="error"]';
  productsList = '.inventory_list';

  // Methods
  visit() {
    cy.visit("/");
    return this;
  }

  enterUsername(username) {
    cy.get(this.usernameInput).clear().type(username);
    return this;
  }

  enterPassword(password) {
    cy.get(this.passwordInput).clear().type(password);
    return this;
  }

  clickLoginButton() {
    cy.get(this.loginButton).click();
    return this;
  }

  login(username, password) {
    this.enterUsername(username);
    this.enterPassword(password);
    this.clickLoginButton();
    return this;
  }

  // Assertions
  verifyRedirectToInventory() {
    cy.url().should("include", "/inventory.html");
    return this;
  }

  verifyProductsListVisible() {
    cy.get(this.productsList).should("be.visible");
    return this;
  }

  verifyErrorMessage() {
    cy.get(this.errorMessage)
      .should("be.visible")
      .and("contain", "Username and password do not match");
    return this;
  }

  verifyLockedOutErrorMessage() {
    cy.get(this.errorMessage)
      .should("be.visible")
      .and("contain", "Sorry, this user has been locked out");
    return this;
  }

  verifyStillOnLoginPage() {
    cy.url().should("eq", Cypress.config().baseUrl + "/");
    return this;
  }

  verifyRequiredUsernameError() {
    cy.get(this.errorMessage)
      .should("be.visible")
      .and("contain", "Username is required");
    return this;
  }
}

export default LoginPage;
