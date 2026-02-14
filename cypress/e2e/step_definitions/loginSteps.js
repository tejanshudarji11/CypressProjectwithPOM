import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import LoginPage from "../../pages/LoginPage";

const loginPage = new LoginPage();

Given("user is on the login page", () => {
  loginPage.visit();
});

When("user enters valid username and password", () => {
  const validUsername = Cypress.env("valid_username");
  const validPassword = Cypress.env("valid_password");
  loginPage.enterUsername(validUsername);
  loginPage.enterPassword(validPassword);
});

When("user enters invalid username and password", () => {
  loginPage.enterUsername("invalid_user");
  loginPage.enterPassword("wrong_password");
});

When("user enters locked out username and password", () => {
  const lockedOutUsername = Cypress.env("invalid_username");
  const invalidPassword = Cypress.env("invalid_password");
  loginPage.enterUsername(lockedOutUsername);
  loginPage.enterPassword(invalidPassword);
});

When("user leaves username and password empty", () => {
  loginPage.enterUsername("");
  loginPage.enterPassword("");
});

When("user clicks the login button", () => {
  loginPage.clickLoginButton();
});

Then("user should be redirected to the inventory page", () => {
  loginPage.verifyRedirectToInventory();
});

Then("user should see the products list", () => {
  loginPage.verifyProductsListVisible();
});

Then("user should see an error message", () => {
  loginPage.verifyErrorMessage();
});

Then("user should see a locked out error message", () => {
  loginPage.verifyLockedOutErrorMessage();
});

Then("user should remain on the login page", () => {
  loginPage.verifyStillOnLoginPage();
});

Then("user should see a required username error message", () => {
  loginPage.verifyRequiredUsernameError();
});
