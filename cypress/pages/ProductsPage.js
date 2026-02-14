/**
 * ProductsPage - Page Object Model for Products functionality
 * Contains all locators and action methods for the products page
 */
class ProductsPage {
  // Locators
  productsList = ".inventory_list";
  productItem = ".inventory_item";
  addToCartButton = ".btn_inventory";
  cartIcon = ".shopping_cart_link";
  cartBadge = ".shopping_cart_badge";
  continueShoppingButton = "#continue-shopping";
  burgerMenu = "#react-burger-menu-btn";
  logoutLink = "#logout_sidebar_link";

  // Methods
  visit() {
    cy.visit("/inventory.html");
    return this;
  }

  addProductToCart(productName) {
    cy.contains(this.productItem, productName)
      .find(this.addToCartButton)
      .click();
    return this;
  }

  removeProductFromCart(productName) {
    cy.contains(this.productItem, productName)
      .find(this.addToCartButton)
      .click();
    return this;
  }

  removeAllProductsFromCart() {
    // Click on cart icon to see items
    cy.get(this.cartIcon).click();
    // Get all remove buttons in cart and click them
    cy.get(".cart_item").each(($item) => {
      cy.wrap($item).find(".cart_button").click();
    });
    return this;
  }

  clickCartIcon() {
    cy.get(this.cartIcon).click();
    return this;
  }

  clickContinueShopping() {
    cy.get(this.continueShoppingButton).click();
    return this;
  }

  // Assertions
  verifyProductsListVisible() {
    cy.get(this.productsList).should("be.visible");
    return this;
  }

  verifyProductInCart(productName) {
    cy.get(this.cartIcon).should("contain", "1");
    return this;
  }

  verifyCartBadge(count) {
    cy.get(this.cartBadge).should("contain", count);
    return this;
  }

  verifyCartBadgeNotVisible() {
    cy.get(this.cartBadge).should("not.exist");
    return this;
  }

  verifyOnProductsPage() {
    cy.url().should("include", "/inventory.html");
    return this;
  }

  logout() {
    cy.get(this.burgerMenu).click();
    cy.get(this.logoutLink).click();
    return this;
  }
}

export default ProductsPage;
