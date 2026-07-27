import { Given, When, Then, Before, After, BeforeAll, AfterAll, BeforeStep, AfterStep } from '@cucumber/cucumber';

//beforeAll hook will be executed only once
BeforeAll(function() {
    console.log('=========================');
    console.log('BeforeAll hook is executed');
    console.log('=========================');
});

//before hook will be executed before each scenario
//can be used for launching the browser, navigating to the site
Before(function(scenario) {
    console.log('************************');
    //console.log('Before hook is executed');
    //to fetch scenario level information, we can use scenario in the function parentheses and scenario.pickle.name to get the name of scenario
    console.log('Before hook is executed '+scenario.pickle.name);
    console.log('Before hook is executed '+scenario.pickle.id);
    console.log('************************');
});

//tagged hook - this will be executed only for the sanity tagged scenario
Before({tags: "@sanity"}, function() {
    console.log('+++++++++ Before @sanity tagged hook hook is executed +++++++++');
});

//beforestep hook is used when we want to record after every step - for logging purpose, detailed report, screenshots
BeforeStep(function() {
    console.log('+++++++++ BeforeStep hook is executed +++++++++');
});

AfterStep(function() {
    console.log('+++++++++ AfterStep hook is executed +++++++++');
});

//after hook
//can be used for closing the browser, or if scenario fails and we need some reporting
After(function(scenario) {
    console.log('************************');
    console.log('After hook is executed '+scenario.result?.status);
    console.log('************************');
});

//afterall hook will be executed only once
AfterAll(function() {
    console.log('=========================');
    console.log('AfterAll hook is executed');
    console.log('=========================');
});

Given('The browser is open', function() {
    //code to check browser is open; this is like pre requisite.
    console.log('The browser is open');
});

Given('I am on the login page', function() {
    //code to check I am on login page; this is like pre requisite.
    console.log('I am on the login page');
});

Given('I am on Facebook Home Page', function () {
    // 1. Navigate to Facebook homepage
    console.log('Navigating to Facebook home page');
});

Given('The login button is visible', function () {
    // 1. Code to check if the login button is visible
    console.log('Checking if login button is visible');
});

When('I enter valid credentials', function () {
    // 2. Code to enter valid credentials
    console.log('Entering valid credentials');
});

When('I enter {string} as username', function(string) {
    //Code to input username
    console.log(`Entering ${string} as username`);
});

When('I enter {string} as password', function(string) {
    //Code to input password
    console.log(`Entering ${string} as password`);
});

When('I enter {int} as phone number', function(int) {
    //Code to input phone number
    console.log(`Entering ${int} as phone number`);
});

When('I enter invalid credentials', function () {
    // 2. Code to enter valid credentials
    console.log('Entering invalid credentials');
});

When('I click the login button', function() {
    // 3. Code to click on login button
    console.log('Clicking the login button');
});

Then('I should be redirected to the dashboard', function() {
    // 6. Code to verify successful login
    console.log('Verifying redirection to the dashboard');
});

Then('I should see a welcome message', function() {
    // 7. Code to verify successful login
    console.log('Verifying welcome message is displayed');
});

Then ('I should see an error message', function() {
    //Code to verify the error message
    console.log('Invalid credentials, try again');
});