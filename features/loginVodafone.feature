Feature: Vodafone Registration Flow

  Scenario: Attempt to create a new registration profile
    Given I navigate to Vodafone Australia homepage
    When I click on the My Vodafone login option
    And I choose Manage account option 
    And I click Set up new login 
    And I enter email as "test_automation@gmail.com"
    Then I should be able to click on the Continue button