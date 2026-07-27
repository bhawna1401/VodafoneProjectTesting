@regression
Feature: Login Facebook Feature
    As a user
    I want to be able to log in to the application
    so that I can access my account. 

Background:
    Given The browser is open
    And I am on the login page

@sanity @regression
Scenario: Successful Login
    Given I am on Facebook Home Page
    And The login button is visible
    When I enter "billuSharma" as username
    And I enter "password123" as password
    And I enter 123456 as phone number
    And I click the login button
    Then I should be redirected to the dashboard
    And I should see a welcome message

@sanity @regression @test
Scenario: Unsuccessful Login
    Given I am on Facebook Home Page
    And The login button is visible
    When I enter "billu" as username
    And I enter "password" as password
    And I enter 345678 as phone number
    And I click the login button
    Then I should see an error message

@smoke 
Scenario Outline: Successful Logins
    Given I am on Facebook Home Page
    And The login button is visible
    When I enter "<username>" as username
    And I enter "<password>" as password
    And I enter <phone_number> as phone number
    And I click the login button
    Then I should be redirected to the dashboard
    And I should see a welcome message
    Examples:
        | username | password | phone_number |
        | billubhayankar | password123 | 1234567 |
        | billusharma1 | password | 234567 |