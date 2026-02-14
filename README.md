# Cypress + Cucumber BDD Automation Framework

A complete Cypress automation framework with Cucumber BDD (Behavior Driven Development) using the Page Object Model (POM) design pattern.

## 🎯 Project Overview

This framework is designed for automated testing of web applications using Cypress and Cucumber. It follows industry best practices with Page Object Model pattern for maintainable and scalable test automation.

### Framework Architecture

```
cypress/
├── e2e/
│   ├── features/          # Feature files (Gherkin syntax)
│   │   ├── login.feature
│   │   ├── product.feature
│   │   └── checkout.feature
│   └── step_definitions/ # Step definition files
│       ├── loginSteps.js
│       ├── productSteps.js
│       └── checkoutSteps.js
├── pages/                 # Page Object Model classes
│   ├── LoginPage.js
│   ├── ProductsPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
└── support/              # Support files and custom commands
    ├── commands.js
    └── e2e.js
```

## 🛠️ Tech Stack

- **Cypress** (v13.6.0) - Modern automation framework
- **Cucumber Preprocessor** (@badeball/cypress-cucumber-preprocessor v20.0.0)
- **JavaScript** - Programming language
- **Page Object Model** - Design pattern

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm (Node Package Manager)

## 🚀 Installation

1. Clone the repository:
```
bash
git clone <repository-url>
cd <project-folder>
```

2. Install dependencies:
```
bash
npm install
```

## ▶️ Running Tests

### Run all tests
```
bash
npm test
```

### Run tests in headed mode (with browser visible)
```
bash
npm run cy:run:headed
```

### Run tests with specific tag
```
bash
# Run only login tests
npm run cy:run:tags -- "@login"

# Run only product tests
npm run cy:run:tags -- "@products"

# Run only checkout tests
npm run cy:run:tags -- "@checkout"
```

### Open Cypress Test Runner
```
bash
npm run cy:open
```

## 🔐 Session Management (Important)

This framework implements **session sharing** to avoid logging in before every scenario. Here's how it works:

### How Session Sharing Works

1. **cy.session() Command**: The custom `cy.login()` command uses `cy.session()` to cache the login session.

2. **Session Key**: The session is keyed by username and password combination (`[username, password]`).

3. **First Login**: When the test runs for the first time, it performs the actual login operation.

4. **Subsequent Runs**: For subsequent test runs within the same spec file (and across spec files), Cypress uses the cached session instead of logging in again.

5. **Validation**: The session has a `validate()` function that checks if the session is still valid by visiting the inventory page.

### Implementation in commands.js

```
javascript
Cypress.Commands.add("login", (username, password) => {
  const loginSession = () => {
    cy.visit("/");
    cy.get('[data-test="username"]').clear().type(username);
    cy.get('[data-test="password"]').clear().type(password);
    cy.get('[data-test="login-button"]').click();
    cy.url().should("include", "/inventory.html");
    cy.get(".inventory_list").should("be.visible");
  };

  cy.session([username, password], loginSession, {
    validate() {
      cy.visit("/inventory.html");
      cy.url().should("include", "/inventory.html");
    },
  });
});
```

### Using Session in Tests

In step definitions, simply call:
```
javascript
Given("user is logged in as standard user", () => {
  const validUsername = Cypress.env("valid_username");
  const validPassword = Cypress.env("valid_password");
  cy.login(validUsername, validPassword);
});
```

## 🎯 Feature Files & Tags

### Login Feature (@login)
- `@valid-login` - Valid credentials login
- `@invalid-login` - Invalid credentials
- `@locked-out-user` - Locked out user
- `@empty-credentials` - Empty fields

### Product Feature (@products)
- `@add-product-to-cart` - Add single product
- `@add-multiple-products` - Add multiple products
- `@remove-product-from-cart` - Remove product
- `@continue-shopping` - Continue shopping flow

### Checkout Feature (@checkout)
- `@complete-checkout` - Full checkout process
- `@checkout-empty-cart` - Empty cart checkout
- `@checkout-invalid-info` - Invalid information

## 🔧 Environment Variables

Credentials are stored in `cypress.config.js`:

```
javascript
env: {
  valid_username: "standard_user",
  valid_password: "secret_sauce",
  invalid_username: "locked_out_user",
  invalid_password: "wrong_password"
}
```

Access in tests:
```
javascript
Cypress.env("valid_username")
Cypress.env("valid_password")
```

## 📝 Page Object Model

Each page has:
- **Locators** - Element selectors
- **Action Methods** - Operations (click, type, etc.)
- **Assertions** - Verification methods

Example:
```
javascript
// In LoginPage.js
class LoginPage {
  usernameInput = '[data-test="username"]';
  
  enterUsername(username) {
    cy.get(this.usernameInput).clear().type(username);
    return this;
  }
}
```

## 🏗️ Project Structure

```
├── cypress.config.js      # Cypress configuration
├── package.json           # Dependencies and scripts
├── .gitignore            # Git ignore rules
├── README.md             # This file
├── cypress/
│   ├── e2e/
│   │   ├── features/     # BDD feature files
│   │   └── step_definitions/  # Step implementations
│   ├── pages/           # Page Object classes
│   └── support/         # Custom commands & setup
└── node_modules/        # Dependencies
```

## ✅ Best Practices Used

- No hardcoded waits (Cypress handles waiting automatically)
- Page Object Model for maintainability
- Session sharing for efficiency
- Environment variables for configuration
- Custom commands for reusability
- Proper BDD structure with Given/When/Then
- Tags for test organization
- Clean, production-level code

## 🐛 Troubleshooting

### If tests fail to run:
1. Ensure Node.js is installed: `node --version`
2. Install dependencies: `npm install`
3. Clear Cypress cache: `npx cypress cache clear`

### If session issues occur:
1. Clear browser cache
2. Run `npx cypress clear`

### For debugging:
1. Use `cy.log()` to print messages
2. Use `.debug()` to pause execution
3. Check Cypress logs in the Test Runner

## 📄 License

MIT License
