Feature: Login functionality

    Scenario Outline: Login with different credentials
        Given the user is on the login page
        When the user logs in with username "<username>" and password "<password>"
        Then the user should see "<expectedMessage>"

        Examples:
            | username    | password             | expectedMessage                |
            | tomsmith    | SuperSecretPassword! | You logged into a secure area! |
            | invalidUser | invalidPassword      | Your username is invalid!      |
            | tomsmith    | wrongPassword        | Your password is invalid!      |