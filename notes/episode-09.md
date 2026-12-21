# Optimizing out App

### Single Responsibility Principle

**Single Responsibilty Principle tells that a `Class` or a `Component` should have a one specific job. It should not handle muliptle responsibilities.**æ

For Example :

- Suppose we take header component. It's work should be only rendering the `NAV_ITEMS` and Navigation.

We should not do a lot of things in our component, and if we are doing multiple things in the same component then, it should be broken down into different components.

### Creating our own `Custom Hooks`.

**What are Hooks?**

- Hooks are normal JavaScript functions, but these are special JavaScript Functions, which are given to us by React.

So, Creating a Custom Hook is not a mandatory thing, but it's a very good thing. It will make code more readable and more modular and make it more reusable.

In our code, we are going to remove the data fetching logic from the `RestaurantMenu` component. So, now somehow magically I want the restaurant information into component, so the `RestaurantMenu` does not have to worry about the implementation of this hook. So, the Single Responsibility of the `RestaurantMenu` is to get the data and display the data, so how to get the data is abstracted.

`Creating Custom hooks for api calls is recommended approach as the component has to only worry about the rendering not about the how to get the data.`

Application size | Recommended approach

- Small learning project | Custom hooks + fetch
- Medium application | Custom hooks + central API service
- Large production application | Custom hooks + TanStack Query
- Complex global client state | Redux Toolkit / Context where appropriate

### Thinks to remember while writing the hook

1. Finalize the contract
`What is the input of the Hook` and `What is the output of the Hook`.