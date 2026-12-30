# Developer Testing

**For a large application, I'm not going to test everything in my application when I am writing some new code or functionality, right?**

- Even If I write a single line of code, that can introduce bugs in our application anywhere.

### Developer can do two types of testing

1. Manual testing

- Suppose I created a search functionality, then what i will do, I will check if it is workin.
- This type of testing is known as Manual Testing.

2. Writing Test Cases which will test our Application automatically.

### What are different types of testing that we can do in a react application as a developer?

- There are three types of testing we developers can do while writing code

1. Unit Testing
2. Integration Testing
3. End to End Testing - e2e testing

### Unit Testing

- Test our react code in Isolation.
- One `unit` of `code` or one `unit` of `react application`, which we can call it as `Component`.
- Testing a small unit of react application, not the whole application.

### Integration Testing

- Testing the integration of the components.
- In a large Application, there are so many components and these components talk to each other.

### End to End Testing

- Testing a react application as soon as the user lands on the website to the user leaves the website.
- Basically, end to end testing will start from user landing onto the page, click on the login button, entering username, password, going inside it finding the restaurant, adding items to the cart, and then checking out.
- Meaning simulating, what the user will do throughout the application.
- **It requires some different types of tools like Cypress, Puppeteer, Selenium.**

