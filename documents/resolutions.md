##1. Six most important user journeys from the website:

Case 1 - User SignUp Flow:
Verify that a new user can successfully sign up and register on the application, creating a valid account that can be used for subsequent login and transactions

Case 2 - Valid User should ne able to add product to cart Flow:
Verify that a registered user can successfully log in and add the first available product to the shopping cart.

Case 3 - User should be able to complete the payment for product added:
Verify that a logged-in user can proceed to checkout for the selected product(s) and successfully complete the payment process

Case 4 - Add All Products Priced Below 1000 Rupees to Cart
Verify that a user can identify and add all products priced below 1000 Rupees to the shopping cart

Case 5 – Email Subscription Flow:
The objective of this test case is to ensure that a user can successfully subscribe to receive the latest updates from the website. The flow involves entering a valid email address in the subscription field, submitting it, and verifying that a success message or confirmation is displayed. This ensures that the subscription system is functioning correctly and the user is informed about updates on a regular basis.

Case 6 - Cart Retention After Re-Login:
To validate that a logged-in user’s shopping cart retains selected products across sessions, ensuring that products added to the cart persist after logout and re-login.


***************************************************************************************
##2. Below is the list of test cases which were chosen to automate and reason for same:

Case 1: User SignUp Flow <tc001-user-registration.spec.js>:
Reason: This is the major start point for every user to explore the application and proceed to next step

Case 2: Valid User should ne able to add product to cart Flow<tc002-user-addfirstproducttocart.spec.js>:
Reason: By using this functionality the user can check if his credentials are valid and dive into the application with proper authentication

Case 3: User should be able to complete the payment for product added<tc003-user-checkout-the-productE2E.spec.js>:
Reason: This flow makes sure that the core functionality of adding the product to the cart as per the wish list is added and payment flow is completed, here the end-to-end funtionality is verified

Case 4: Add All Products Priced Below 1000 Rupees to Cart<tc004-user-addproducts-of-specific-price.spec.js>
Reason: This flow makes sure that validation of dynamic product selection is done based on price, which is a critical business scenario..

Note: Automated an additional flow on top expectation
Case 5: Cart Retention After Re-Login<tc005-user-cartRetention.spec.js>
Reason: This test simulates a real-world e-commerce behavior where users expect their cart to remain intact when they return to the application.

These above test cases were chosen because automating them provides maximum coverage of critical workflows, ensures business-critical functionality works reliably, and reduces regression risk for frequent releases.”


***************************************************************************************
##3.  Framework and programming language chosen

I chose Playwright with Javascript because of the following reasons:
   --Supports most of the web application and is a Open source Tool 
   --Has built-in auto waits
   --Runs tests in parallel
   --Multiple browsers support (Cross Browser Testing)
   --Excellent Reporting Feature with proper reporting of passed   and failed cases with proper Timestamp so that even Layman is able understand the flow 
   --Falky test handling is at ease
   --Supports easy steps for handling screenshot, record videos and we can view the trace of the flow
   --Page object Model implementation is very easily implementable 
   
Javascript was chosen as programming language because
    --Javascript Code is concise 
    --async/await, makes asynchronous operations easier
    --Beginner Friendly and easy syntax


***************************************************************************************
Folder Details:

Documents : resolution.md contains detailed explanation related to framework and all the question and answers
pages folder: contains the details related to each pages like the methods and xpaths related to respective pages
tests folder: contains all the test cases that are chosen to be scripted 
resources folder: contains the test data in json file
playwright.json contains all the needed configuration 
test result and playwright report folder: contains all the test results 
node modules: contains all the dependancies

***************************************************************************************
Run commands

npx playwright test tests/tc001-user-registration.spec.js --headed
npx playwright test tests/tc002-user-addfirstproducttocart.spec.js --headed
npx playwright test tests/tc003-user-checkout-the-productE2E.spec.js --headed
npx playwright test tests/tc004-user-addproducts-of-specific-price.spec.js --headed
npx playwright test tests/tc005-user-cartRetention.spec.js --headed