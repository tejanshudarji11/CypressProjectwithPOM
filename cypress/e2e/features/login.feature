@login
Feature: Login Functionality

  Background:
    Given user is on the login page

  @valid-login
  Scenario: User logs in with valid credentials
    When user enters valid username and password
    And user clicks the login button
    Then user should be redirected to the inventory page
    And user should see the products list

  @invalid-login
  Scenario: User logs in with invalid credentials
    When user enters invalid username and password
    And user clicks the login button
    Then user should see an error message
    And user should remain on the login page

  @locked-out-user
  Scenario: User tries to login with locked out user
    When user enters locked out username and password
    And user clicks the login button
    Then user should see a locked out error message

  @empty-credentials
  Scenario: User tries to login with empty credentials
    When user leaves username and password empty
    And user clicks the login button
    Then user should see a required username error message
