# Redux Toolkit

- First of All, React and Redux are seperate libraries, redux offers `State Management` and does not need to be a react application itself, it works with other libraries and framework as well.
- **Redux is not mandatory in our Application.**
- While building a **small Application or even a mid-sized application we don't need redux** but if we are **building a large scale application where data is heavily used where a lot of read and write operations are happening in our react application, there are a lot of react components and a lot of data is being transferred between these components then using Redux makes sense**.
- `Redux` is not the only library that is used for managing state there is a library which is `Zustand`.

### Why do we use Redux

- While building a large-scale application redux offers a great solution for handling data, managing store.
- Our Application becomes easier to debug. Redux offers easy debugging.(**Redux Devtools**)

### There are two ways to write Redux

1. React-Redux - Older way of writing Redux
2. Redux Toolkit - New way of writing Redux.

In this lecture, we are going to learn the new way of writing Redux meaning Redux toolkit.

### What is Redux Store

- Redux Store is a kind of very big JavaScript object with lot of data inside it and it is kept in a central global place.
- This Store can be accessed by any component inside our application in our react application. Components can Write data and Read data from that store.

**The question is it okay to keep all the data inside one big whole state object?**

- Yes, it is fine there is no problem with keeping a very big object with a lot of data inside it.

So that our Redux store does not becomes very big, very clumsy. We have something known as `slices` inside our redux store.

So we have a whole big redux store, and we the parts inside our store, is known as slices.
So we can assume that slice to be a small portion of our redux store. And we create multiple slices inside our redux store.

### The question is `Why do we need slices?`

To keep the data seperate, we make logical partitions and these logical partitions are slices.

Now, In our app what will be slices inside it?

- userSlice
- cartSlice
- themeSlice

Now as we are going to implement the cart Feature then, when we click on `Add to Cart` button then how does the data goes inside the cartSlice.

We can't directly add data to the cardSlice, redux says that you cannot modify you slice. There is a way we can do that.

### Write the data

- When we click on `Add to Cart` button, it `dispatches` an `action`.
- After dispatching an action, it calls a `function` and this function modifies the card.

`button` --> `dispatch(action)` --> `function` --> `updates the redux/slice`

- What is this function that is modifying the slice, what is this function actually? This function is known as `reducer`.
- When you hit the add button, it dispatches an action which calls the reducer function which modifies/updates the slice of our redux store.

### To read the data

- Now, how can we get the data from the redux store/slice into our cart page.
- For that, we use something known as `selector`.
- This Selector will give us data from our slice to our react component.
- When we use selector, this phenomenon is known as `subscribing to the store`.
- Now `subscribing to the store` means it is in sync with my redux store, meaning if the data inside my store changes my react component will update automatically.

`redux/slice` --> `useSelector` --> `react component`

# Steps

- Install Redux Toolkit(@reduxjs/toolkit) and react-redux
- Build Our Store
- Connect our store to our app
- Build a CartSlice
- dispatch(action)
- Selector

### Difference between Redux Toolkit and React-Redux

1. Redux Toolkit (RTK)
   Redux Toolkit is the official, recommended way to write Redux logic. It simplifies Redux development.

It helps us with:

- Creating a Redux store using configureStore().
- Creating slices using createSlice().
- Defining reducers and actions.
- Handling asynchronous logic using createAsyncThunk().

2. React-Redux
   React-Redux is the bridge between Redux and React.

It allows React components to interact with the Redux store.

It provides:

- Provider – Makes the Redux store available to React components.
- useSelector() – Reads data from the Redux store.
- useDispatch() – Dispatches actions to update the store.

### Creating a Slice

- The Slice is created using `createSlice` from '@redux/toolkit'.
- The first argument it takes is:
  1. name - The of name of the slice
  2. initialState - The initial Data which will be stored in redux
  3. reducers - The Functions that are used to communicate and update the redux store.

### What is action in reducers

- An action is something, as so what can be different types of action in a cart -
  1. add an item in cart
  2. remove an item from cart
- It is kind of api's to communicate with redux store.

### While exporting the following was done

```javascript
export const { addItem, removeItem, clearCart } = cartSlice.actions;

export default cartSlice.reducer;
```

When we do createSlice this slice function will return an Object in this cartSlice and this cartSlice Object look like

```
{
    actions: {
        addItem
    },
    reducer
}
```

So When we are doing `cartSlice.actions` we are taking out these actions individually and exporting it

### Now I want to sjow the number of items in my cart

We will use the `Selector`. Selector is nothing but a hook in React.

This Selector gives a access to our redux store.

### Now When I want to add items in my cart

We will use `useDispatch`. It is also a hook in React.

When I dispatch(addItem()). What redux does is that it creates an object

{
payload : what we pass in the arguments `dispatch(addItem())`
}

and it passes the object as a second argument in the slice file for that function `addItem: (state, action)`, it passes it as action
