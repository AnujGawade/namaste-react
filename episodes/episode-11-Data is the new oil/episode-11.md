# Episode 11 – Data Is the New Oil

## Higher-Order Components (HOC)

A **Higher-Order Component (HOC)** is a function that takes a component as an argument and returns a new component.

- A HOC is nothing but a normal JavaScript function.
- It takes an existing component as input.
- It enhances that component by adding extra features or functionality.
- It then returns the enhanced component.

In simple terms, a HOC acts as an **enhancer**: it takes an existing component, adds something to it, and returns a new component.

### Example: Adding a Promoted Label to a Restaurant Card

In this episode, we will learn how to add a **Promoted** label to a `RestaurantCard`.

The idea is to:

1. Create a Higher-Order Component.
2. Pass `RestaurantCard` to that function.
3. Add a **Promoted** label to the card.
4. Return a new component that displays the original restaurant card with the promoted label.

This function is called a **Higher-Order Component** because it takes a component and returns an enhanced component.

### HOCs and Pure Functions

Higher-Order Components should be written as **pure functions**.

A pure function:

- Does not modify or mutate the component passed to it.
- Does not directly change external data or variables.
- Produces a predictable result for the same input, assuming the same surrounding conditions.

A HOC should therefore wrap or compose the original component rather than modifying the original component itself.

> **Key takeaway:** A Higher-Order Component is a JavaScript function that receives a component, enhances it, and returns a new component without modifying the original one.
