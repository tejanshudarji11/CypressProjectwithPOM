/**
 * CartPage - Page Object Model for Cart functionality
 * Contains all locators and action methods for the cart page
 */
class CartPage {
  // Locators
  cartPage = ".cart_list";
  cartItem = ".cart_item";
  cartItemName = ".inventory_item_name";
  removeButton = ".cart_button";
  checkoutButton = '[data-test="checkout"]';
  continueShoppingButton = '[data-test="continue-shopping"]';
  emptyCartMessage = ".cart_empty_message";
  cartIcon = ".shopping_cart_link";

  // Methods
  visit() {
    cy.visit("/cart.html");
    return this;
  }

  clickCartIcon() {
    cy.get(this.cartIcon).click();
    return this;
  }

  clickCheckoutButton() {
    cy.get(this.checkoutButton).click();
    return this;
  }

  clickContinueShoppingButton() {
    cy.get(this.continueShoppingButton).click();
    return this;
  }

  removeItem(itemName) {
    cy.contains(this.cartItem, itemName).find(this.removeButton).click();
    return this;
  }

  // Assertions
  verifyOnCartPage() {
    cy.url().should("include", "/cart.html");
    return this;
  }

  verifyCartItemCount(count) {
    cy.get(this.cartItem).should("have.length", count);
    return this;
  }

  verifyCartIsEmpty() {
    cy.get(this.cartItem).should("not.exist");
    return this;
  }

  verifyEmptyCartMessage() {
    cy.get(this.emptyCartMessage)
      .should("be.visible")
      .and("contain", "Your cart is empty");
    return this;
  }

  verifyCheckoutButtonDisabled() {
    cy.get(this.checkoutButton).should("be.disabled");
    return this;
  }
}

export default CartPage;
