@checkout
Feature: Checkout Functionality

  Background:
    Given user is logged in as standard user
    And user has products in cart

  @complete-checkout
  Scenario: User completes checkout process
    When user clicks on the cart icon
    Then user should see the cart page
    When user clicks checkout button
    Then user should be on the checkout step one page
    When user enters first name "John"
    And user enters last name "Doe"
    And user enters postal code "12345"
    And user clicks continue button
    Then user should be on the checkout step two page
    And user should see order summary
    When user clicks finish button
    Then user should see the order confirmation page

  @checkout-empty-cart
  Scenario: User tries to checkout with empty cart
    When user removes all items from cart
    And user clicks on the cart icon
    Then user should see empty cart message
    And checkout button should be disabled

  @checkout-invalid-info
  Scenario: User tries to checkout with invalid information
    When user clicks on the cart icon
    And user clicks checkout button
    And user enters first name ""
    And user enters last name ""
    And user enters postal code ""
    And user clicks continue button
    Then user should see error messages for required fields
