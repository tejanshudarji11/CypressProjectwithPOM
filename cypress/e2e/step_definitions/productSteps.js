import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import ProductsPage from "../../pages/ProductsPage";
import CartPage from "../../pages/CartPage";

const productsPage = new ProductsPage();
const cartPage = new CartPage();

Given("user is logged in as standard user", () => {
  const validUsername = Cypress.env("valid_username");
  const validPassword = Cypress.env("valid_password");
  cy.login(validUsername, validPassword);
});

Given("user has products in cart", () => {
  const validUsername = Cypress.env("valid_username");
  const validPassword = Cypress.env("valid_password");
  cy.login(validUsername, validPassword);
  productsPage.addProductToCart("Sauce Labs Backpack");
});

When("user views the products list", () => {
  productsPage.verifyProductsListVisible();
});

When("user adds {string} to cart", (productName) => {
  productsPage.addProductToCart(productName);
});

When("user removes {string} from cart", (productName) => {
  productsPage.removeProductFromCart(productName);
});

When("user clicks continue shopping button", () => {
  productsPage.clickContinueShopping();
});

Then("the product should be added to cart", () => {
  productsPage.verifyProductInCart("Sauce Labs Backpack");
});

Then("the cart badge should show {string}", (count) => {
  productsPage.verifyCartBadge(count);
});

Then("the cart should contain {int} items", (count) => {
  cartPage.verifyCartItemCount(count);
});

Then("the cart should be empty", () => {
  cartPage.verifyCartIsEmpty();
});

Then("the cart badge should not be visible", () => {
  productsPage.verifyCartBadgeNotVisible();
});

Then("user should be on the products page", () => {
  productsPage.verifyOnProductsPage();
});

Then("the product should remain in cart", () => {
  productsPage.verifyProductInCart("Sauce Labs Backpack");
});

When("user removes all items from cart", () => {
  productsPage.removeAllProductsFromCart();
});
