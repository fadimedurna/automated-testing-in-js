Feature: Checkbox functionality

    Scenario: Select the first checkbox
        Given the user is on the checkboxes page
        When the user selects the first checkbox
        Then the first checkbox should be selected

    Scenario: Deselect the second checkbox
        Given the user is on the checkboxes page
        When the user deselects the second checkbox
        Then the second checkbox should not be selected