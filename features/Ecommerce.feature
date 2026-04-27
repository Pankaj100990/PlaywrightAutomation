Feature: Ecommerce Validations

    @Regression
    Scenario: Placing the order
    
        Given a login to Ecommerce application with "anshika@gmail.com" and "Iamking@000"
        When Add "ZARA COAT 3" to the cart
        Then Verify "ZARA COAT 3" is displayed in the cart
        When Enter valid details and Place the order
        Then Verify the order is present in the OrderHistory

    @Validation
    @foo
    Scenario Outline: Placing the order
    
        Given a login to Ecommerce2 application with "anshika@gmail.com" and "Iamking@000"
        Then Verify Error message is displayed
        Examples:
            |    username          | password     |
            |   anshika@gmail.com  |Iamking@000   |
            |   hello@123.com      |Iamhello@12   |
    
    
   