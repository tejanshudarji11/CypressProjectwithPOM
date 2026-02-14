/**
 * CheckoutPage - Page Object Model for Checkout functionality
 * Contains all locators and action methods for the checkout pages
 */
class CheckoutPage {
  // Locators for Checkout Step One
  firstNameInput = '[data-test="firstName"]';
  lastNameInput = '[data-test="lastName"]';
  postalCodeInput = '[data-test="postalCode"]';
  continueButton = '[data-test="continue"]';
  cancelButton = '[data-test="cancel"]';
  errorMessage = '[data-test="error"]';

  // Locators for Checkout Step Two
  summaryInfo = ".summary_info";
  summaryItem = ".summary_item";
  finishButton = '[data-test="finish"]';
  summaryTotal = ".summary_total_label";

  // Locators for Order Confirmation
  orderConfirmation = ".complete-header";
  backHomeButton = '[data-test="back-to-products"]';

  // Methods for Checkout Step One
  visit() {
    cy.visit("/checkout-step-one.html");
    return this;
  }

  enterFirstName(firstName) {
    cy.get(this.firstNameInput).clear().type(firstName);
    return this;
  }

  enterLastName(lastName) {
    cy.get(this.lastNameInput).clear().type(lastName);
    return this;
  }

  enterPostalCode(postalCode) {
    cy.get(this.postalCodeInput).clear().type(postalCode);
    return this;
  }

  clickContinueButton() {
    cy.get(this.continueButton).click();
    return this;
  }

  clickCancelButton() {
    cy.get(this.cancelButton).click();
    return this;
  }

  // Methods for Checkout Step Two
  clickFinishButton() {
    cy.get(this.finishButton).click();
    return this;
  }

  // Methods for Order Confirmation
  clickBackHomeButton() {
    cy.get(this.backHomeButton).click();
    return this;
  }

  // Assertions for Checkout Step One
  verifyOnCheckoutStepOne() {
    cy.url().should("include", "/checkout-step-one.html");
    return this;
  }

  verifyRequiredFieldErrors() {
    cy.get(this.errorMessage)
      .should("be.visible")
      .and("contain", "Error: First Name is required");
    return this;
  }

  // Assertions for Checkout Step Two
  verifyOnCheckoutStepTwo() {
    cy.url().should("include", "/checkout-step-two.html");
    return this;
  }

  verifyOrderSummaryVisible() {
    cy.get(this.summaryInfo).should("be.visible");
    return this;
  }

  verifySummaryTotal() {
    cy.get(this.summaryTotal).should("be.visible");
    return this;
  }

  // Assertions for Order Confirmation
  verifyOrderConfirmation() {
    cy.url().should("include", "/checkout-complete.html");
    cy.get(this.orderConfirmation)
      .should("be.visible")
      .and("contain", "Thank you for your order!");
    return this;
  }
}

export default CheckoutPage;
