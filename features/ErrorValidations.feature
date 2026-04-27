Feature: Ecommerce Validations
    @Validation
    @foo
    Scenario Outline: Placing the order
    
        Given a login to Ecommerce2 application with "anshika@gmail.com" and "Iamking@000"
        Then Verify Error message is displayed
        Examples:
            |    username          | password     |
            |   anshika@gmail.com  |Iamking@000   |
            |   hello@123.com      |Iamhello@12   |
    
   