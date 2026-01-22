


// Login Demo 

describe("Login Demo", ()=>{


// test case 1 - Login with valid details 

it("TC001 - Login with valid username and password", ()=>{

// open url 
cy.visit("https://practicetestautomation.com/practice-test-login/");

// header validation 
cy.get('h2').should('have.text', "Test login");

const Username = "student123";
const Password = "Password123";

// cy.wait(3000);

// entering the username 
cy.get("#username").should('be.visible').type(Username);
// cy.wait(3000);

// entering the password
cy.get("#password").should('be.visible').type(Password);
// cy.wait(3000);

// click on the submit button 
cy.get("#submit").should('be.visible').and('be.enabled').click();
// cy.wait(3000);

// Login Success Validation 
cy.get(".post-title").should('be.visible').and('contain.text',"Logged In Successfully");

});



});