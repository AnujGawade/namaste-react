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

All the React Applications are made up of two layers:

1. UI Layer - JSX Part
2. Data Layer - Consists of State, Props, Local Variables, Whatever data we have in our Application.

> **The UI Layer is powered by data layer** - Major Part is handling Data Layer.

### Lifting the State

# Lifting the State

## Lifting State Up

Suppose an interviewer asks you to build an **accordion component** where opening one accordion automatically closes all the other accordions.

Previously, in our application, each `RestaurantCategory` component controlled its own opening and closing behavior. Every category had its own `showItems` state variable.

This meant that each category could open or close independently. The parent component did not know which category was currently open.

To make sure that **only one accordion can be open at a time**, we lift the state up:

1. Remove the `showItems` state variable from each `RestaurantCategory` component.
2. Move that state to the parent component, `RestaurantMenu`.
3. Let `RestaurantMenu` decide which category is currently open.
4. Pass the required state and event handler down to each `RestaurantCategory` through props.

Now, when one category opens, the parent updates the state. The other categories receive the updated value and close automatically.

**Key idea:** Lifting state up means moving state from a child component to its closest common parent so that multiple components can share and coordinate that state.

## Controlled and Uncontrolled Components

### Controlled Components

**Controlled components are controlled by their parent component.**

- They receive their value or state through props.
- The parent decides what should be displayed.
- They notify the parent about user interactions through callback props.
- They do not independently own the state that controls the behavior in question.

In our accordion example, `RestaurantCategory` is controlled because `RestaurantMenu` decides which category is open.

### Uncontrolled Components

**Uncontrolled components manage their own state.**

- They maintain their own state internally.
- The parent does not directly control that state.
- Each component can manage its behavior independently.

In the original accordion implementation, each `RestaurantCategory` was uncontrolled with respect to its open/closed state because it managed its own `showItems` state.

> **Interview takeaway:** Lifting state up is the process of moving shared state to a common parent. It allows the parent to coordinate multiple child components. A component is controlled when its parent supplies and manages the state that determines its behavior; it is uncontrolled when it manages that state internally.

### Props Drilling

React is `One-way Data Stream`, means data is passed from parents to children and then children to their children.

Example:

- Suppose in our application we have to pass dummy variable data from `RestaurantMenu` to `ItemList` component.

```javascript
const dummy = 'Dummy Data';
```

- So I cannot directly pass the data from `RestaurantMenu` to `ItemList` right?
- So instead we pass the dummy from `RestaurantMenu` to `RestaurantCategory` and then to `ItemList` component.
- Now this is a simple usecase, Suppose we have a big react project where we pass data from parent components to there childrens and so on so forth.
- It becomes quiet complicated. It's not a good way.
- This Concept is known as `Prop Drilling`. The problem of passing `props`.
- But Now Suppose I have some data somewhere which I have to access somewhere else. How can we do it?
- Here, `React Context` comes in place(`useContext`).
- Context also solves the problem of Props Drilling. If we had a central store where we can keep the data, we don't need to drill down the props now. Now We can access the data anywhere.

### How we can create a `Context` in React?

```javascript
import { createContext } from 'react';

const UserContext = createContext({
  loggedInUser: 'Default User',
});

export default UserContext;
```

- The Question comes our head is : Can we keep all our data in context. Then If we keep all the data inside context then we don't have to pass in props right?
- But that is not the case, `Only the data that we can use at multiple places or we feel like it can be used in multiple places that is where we will use Context.`

### How can we access the Context in Class based Components?

- As you know we don't have hooks in the Class Based Components. So we can't use `useContext` hook in them.Then How can we access the context in it.

```javascript
<UserContext.Consumer>{(data) => console.log(data)}</UserContext.Consumer>
```

**Now What If we want to not use the default value but if I logged In as a user in my app. How can I modify this context default value**

In our Root file we will import the context like <UserContext.Provider> and pass the value that we need to update.

```javascript
return (
  <UserContext.Provider value={{ loggedInUser: userInfo }}>
    <div className="app">
      <Header />
      <Outlet />
    </div>
  </UserContext.Provider>
);
```

- I have got my context and I am providing a new value to it and I am passing/providing it to my whole app.

### The Context is So powerful that it also updates the state if it is used in the lazy loaded components