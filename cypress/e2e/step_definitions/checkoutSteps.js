import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import ProductsPage from "../../pages/ProductsPage";
import CartPage from "../../pages/CartPage";
import CheckoutPage from "../../pages/CheckoutPage";

const productsPage = new ProductsPage();
const cartPage = new CartPage();
const checkoutPage = new CheckoutPage();

Given("user has products in cart", () => {
  const validUsername = Cypress.env("valid_username");
  const validPassword = Cypress.env("valid_password");
  cy.login(validUsername, validPassword);
  productsPage.addProductToCart("Sauce Labs Backpack");
});

When("user clicks on the cart icon", () => {
  cartPage.clickCartIcon();
});

Then("user should see the cart page", () => {
  cartPage.verifyOnCartPage();
});

When("user clicks checkout button", () => {
  cartPage.clickCheckoutButton();
});

Then("user should be on the checkout step one page", () => {
  checkoutPage.verifyOnCheckoutStepOne();
});

When("user enters first name {string}", (firstName) => {
  checkoutPage.enterFirstName(firstName);
});

When("user enters last name {string}", (lastName) => {
  checkoutPage.enterLastName(lastName);
});

When("user enters postal code {string}", (postalCode) => {
  checkoutPage.enterPostalCode(postalCode);
});

When("user clicks continue button", () => {
  checkoutPage.clickContinueButton();
});

Then("user should be on the checkout step two page", () => {
  checkoutPage.verifyOnCheckoutStepTwo();
});

Then("user should see order summary", () => {
  checkoutPage.verifyOrderSummaryVisible();
});

When("user clicks finish button", () => {
  checkoutPage.clickFinishButton();
});

Then("user should see the order confirmation page", () => {
  checkoutPage.verifyOrderConfirmation();
});

Then("user should see empty cart message", () => {
  cartPage.verifyEmptyCartMessage();
});

And("checkout button should be disabled", () => {
  cartPage.verifyCheckoutButtonDisabled();
});

Then("user should see error messages for required fields", () => {
  checkoutPage.verifyRequiredFieldErrors();
});
