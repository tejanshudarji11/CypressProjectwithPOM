@products
Feature: Product Functionality

  Background:
    Given user is logged in as standard user

  @add-product-to-cart
  Scenario: User adds a product to cart
    When user views the products list
    And user adds "Sauce Labs Backpack" to cart
    Then the product should be added to cart
    And the cart badge should show "1"

  @add-multiple-products
  Scenario: User adds multiple products to cart
    When user adds "Sauce Labs Backpack" to cart
    And user adds "Sauce Labs Bike Light" to cart
    Then the cart should contain 2 items
    And the cart badge should show "2"

  @remove-product-from-cart
  Scenario: User removes a product from cart
    When user adds "Sauce Labs Backpack" to cart
    And user removes "Sauce Labs Backpack" from cart
    Then the cart should be empty
    And the cart badge should not be visible

  @continue-shopping
  Scenario: User continues shopping after adding to cart
    When user adds "Sauce Labs Backpack" to cart
    And user clicks continue shopping button
    Then user should be on the products page
    And the product should remain in cart
