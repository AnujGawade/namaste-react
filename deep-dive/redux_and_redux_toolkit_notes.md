# Redux and Redux Toolkit --- Notes

## 1. What is Redux?

**Redux is a predictable state-management library for JavaScript
applications.** It helps an application manage shared state in one
central place.

- Redux and React are separate libraries.
- Redux can be used with React, but it is not limited to React. It can
  also be used with other UI libraries or without a UI framework.
- **Redux is optional.** A React application does not automatically
  need Redux.
- For React applications, **React-Redux** provides the official
  bindings that let React components interact with a Redux store.

> Think of Redux as a central place to manage shared application state,
> with clear rules for how that state can change.

## 2. When should we use Redux?

Redux can be useful when:

- Many components need to access the same data.
- Components in different parts of the component tree need to share or
  update state.
- State updates are becoming difficult to coordinate with props and
  local component state.
- The application has complex state transitions or business logic.
- You want predictable updates and debugging tools such as Redux
  DevTools.

Redux is **not automatically required for every large application**, and
a small application is not forbidden from using it. Choose it based on
the complexity and sharing needs of the state---not only the
application's size.

### Do we need Redux for every state?

No. Keep state as close as practical to where it is used.

---

State type Common choice

---

Input value, dropdown visibility, React component state (`useState`)
modal open/close

State shared by a small group of Lift state up or use Context
nearby components

Shared client-side state used Redux Toolkit or another state
across many features library

Data fetched from a server and A data-fetching/cache library such
cached (products, users, orders) as RTK Query or TanStack Query;
Redux can also be used where
appropriate

---

Other state-management libraries include **Zustand** and **MobX**. Each
has different APIs and trade-offs.

## 3. Redux, React-Redux, and Redux Toolkit

These names are related, but they are not interchangeable.

### Redux

The core state-management library. It provides concepts such as the
store, actions, and reducers.

### React-Redux

The official React integration for Redux. It provides tools such as:

- `<Provider>` --- makes the Redux store available to the React
  component tree.
- `useSelector()` --- reads data from the store and subscribes the
  component to relevant updates.
- `useDispatch()` --- gives a component access to the store's
  `dispatch` function.

React-Redux is **not simply the old way of writing Redux**. It is still
the standard React binding and is commonly used together with Redux
Toolkit.

### Redux Toolkit (RTK)

Redux Toolkit is the **recommended modern way to write Redux logic**. It
reduces boilerplate and provides useful utilities such as:

- `configureStore()` --- creates and configures a Redux store.
- `createSlice()` --- creates a slice, its reducer logic, and action
  creators.
- Immer integration --- allows reducer code to use mutation-like
  syntax while producing immutable state updates.
- RTK Query --- tools for fetching and caching server data.

In a modern React application, you will commonly use **Redux Toolkit +
React-Redux**.

## 4. What is the Redux Store?

The **Redux store** is the central object that holds the application's
Redux state.

You can think of it as one JavaScript state tree containing data for
different features.

For example:

```js
{
  user: {
    name: "Anuj",
    isLoggedIn: true
  },
  cart: {
    items: [],
    totalQuantity: 0
  },
  theme: {
    mode: "dark"
  }
}
```

This is one root state object. The different sections (`user`, `cart`,
and `theme`) are commonly managed by separate slices.

### Can the store contain one large state object?

Yes. Redux is designed around a single store and a single root state
tree. The state can contain many sections.

The goal is not necessarily to make the store small. The goal is to
**organize state by feature and keep updates predictable**.

## 5. What are Redux Slices?

A **slice** is a portion of the Redux state associated with a particular
feature or domain of the application. A slice usually contains:

1.  Its initial state.
2.  Reducer functions that describe how that state changes.
3.  Action creators generated from those reducer functions by
    `createSlice()`.

For example, an e-commerce application might have:

- `userSlice` --- user/account-related state.
- `cartSlice` --- cart items and quantities.
- `themeSlice` --- theme preference.
- `wishlistSlice` --- wishlist data.

A simplified root state might look like:

```js
{
  user: { /* user state */ },
  cart: { /* cart state */ },
  theme: { /* theme state */ },
  wishlist: { /* wishlist state */ }
}
```

Each slice manages its own part of the state. The store combines those
parts into the root state.

## 6. How do we write data to the Redux Store?

A component should not directly change the Redux store's state. Instead,
it **dispatches an action** describing what happened.

A reducer handles that action and calculates the next state.

For example, when a user clicks **Add to Cart**:

```text
User clicks "Add to Cart"
          |
          v
dispatch(addItem(product))
          |
          v
Redux sends the action to the reducer
          |
          v
Reducer calculates the next cart state
          |
          v
Redux store saves the new state
          |
          v
Subscribed React components update when needed
```

### Important Redux terms

**Action:** An object describing an event or something that happened. A
typical action has a `type` and may also carry a `payload`.

Example:

```js
{
  type: "cart/addItem",
  payload: {
    id: 101,
    name: "Headphones"
  }
}
```

**Dispatch:** The process of sending an action to the Redux store.

**Reducer:** A function that receives the current state and an action,
then calculates and returns the next state.

Conceptually:

```js
(state, action) => nextState;
```

A reducer must be predictable. It should not perform side effects such
as making API calls, generating random values, or directly manipulating
the DOM.

**Payload:** The data carried by an action. For example,
`addItem(product)` carries the product as its payload.

### Does a reducer directly mutate the state?

In traditional Redux reducer code, you must return a new state rather
than mutate the existing state.

Redux Toolkit uses **Immer** internally. This means you can write
mutation-like code inside a `createSlice()` reducer:

```js
addItem: (state, action) => {
  state.items.push(action.payload);
};
```

Although this looks like direct mutation, Immer safely produces an
immutable next state. This syntax is safe **inside Redux Toolkit's
Immer-powered reducers**; it is not a general permission to mutate Redux
state anywhere in your application.

## 7. How do we read data from the Redux Store?

A React component commonly reads Redux state with the `useSelector()`
hook from React-Redux.

Example:

```js
import { useSelector } from 'react-redux';

function Cart() {
  const cartItems = useSelector((store) => store.cart.items);

  return <p>Items in cart: {cartItems.length}</p>;
}
```

Here:

- `useSelector()` receives a selector function.
- The selector receives the Redux root state.
- `store.cart.items` selects the cart's items.
- The component subscribes to the selected result and can re-render
  when that result changes.

This is why we say the component **subscribes to the Redux store**.

A selector should normally return the specific data the component needs
rather than the entire store.

## 8. `useDispatch()` and `useSelector()` --- the two hooks to remember

### `useDispatch()`

Use it when a component needs to dispatch an action to update Redux
state.

```js
import { useDispatch } from 'react-redux';
import { addItem } from './cartSlice';

function AddToCartButton({ product }) {
  const dispatch = useDispatch();

  return (
    <button onClick={() => dispatch(addItem(product))}>Add to Cart</button>
  );
}
```

### `useSelector()`

Use it when a component needs to read data from the Redux store.

```js
import { useSelector } from 'react-redux';

function CartCount() {
  const count = useSelector((state) => state.cart.totalQuantity);

  return <span>{count}</span>;
}
```

**Remember:**

- `useDispatch()` → send an action / request a state update.
- `useSelector()` → read a selected value from the store.

## 9. A small Redux Toolkit example

### Step 1: Create a slice

```js
// cartSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  totalQuantity: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      state.items.push(action.payload);
      state.totalQuantity += 1;
    },

    clearCart: (state) => {
      state.items = [];
      state.totalQuantity = 0;
    },
  },
});

export const { addItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
```

What `createSlice()` does for us:

- Uses the slice name (`cart`) to generate action type names.
- Creates action creators such as `addItem()` and `clearCart()`.
- Creates the reducer that handles those actions.

### Step 2: Configure the store

```js
// store.js
import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';

const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

export default store;
```

The key `cart` determines the location of this slice in the root state.
We can read it using `state.cart`.

### Step 3: Provide the store to React

```jsx
// main.jsx (or index.js)
import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import App from './App';
import store from './store';

ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <App />
  </Provider>,
);
```

`Provider` makes the Redux store available to components in the React
tree.

### Step 4: Dispatch an action

```jsx
import { useDispatch } from 'react-redux';
import { addItem } from './cartSlice';

function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <button onClick={() => dispatch(addItem(product))}>Add to Cart</button>
  );
}
```

### Step 5: Select data from the store

```jsx
import { useSelector } from 'react-redux';

function Cart() {
  const items = useSelector((state) => state.cart.items);
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);

  return (
    <div>
      <h2>Cart ({totalQuantity})</h2>
      {items.map((item) => (
        <p key={item.id}>{item.name}</p>
      ))}
    </div>
  );
}
```

## 10. Complete data flow --- remember this

```text
                 React Component
                        |
              User performs an action
                        |
                        v
                useDispatch()
                        |
                        v
                dispatch(action)
                        |
                        v
                 Redux Store
                        |
                        v
                Slice Reducer
                        |
             Calculates next state
                        |
                        v
                 Updated Store
                        |
                        v
                 useSelector()
                        |
                        v
             React component updates
```

More precisely, dispatching an action sends it through the store's
reducer logic. The reducer calculates the next state, and React-Redux
notifies subscribed components when their selected data has changed.

## 11. Key points to remember

- Redux is a state-management library; React is a UI library.
- Redux is optional---not every React application needs it.
- React-Redux connects Redux with React.
- Redux Toolkit is the recommended modern approach for writing Redux
  logic.
- The Redux store holds the root state tree.
- A slice manages one feature/domain portion of that state.
- An action describes what happened.
- `dispatch()` sends an action to the store.
- A reducer calculates the next state.
- `useSelector()` reads selected state and subscribes a component to
  it.
- `useDispatch()` lets a component dispatch actions.
- Redux Toolkit uses Immer so reducers can use mutation-like syntax
  safely.
- Keep local UI state local; use shared state management when state
  genuinely needs to be shared.

## 12. Quick interview revision

**Q: What is Redux?**\
Redux is a predictable state-management library that helps manage shared
application state in a centralized store.

**Q: Is Redux part of React?**\
No. Redux is independent of React. React-Redux provides the bindings
that allow React components to use a Redux store.

**Q: What is Redux Toolkit?**\
Redux Toolkit is the recommended modern way to write Redux logic. It
reduces boilerplate and provides utilities such as `configureStore()`
and `createSlice()`.

**Q: What is a Redux store?**\
The store holds the application's Redux state as a single root state
tree.

**Q: What is a slice?**\
A slice represents one feature/domain portion of the Redux state and
contains its initial state and reducer logic.

**Q: What is an action?**\
An action is a plain object that describes an event or something that
happened. It may contain a payload.

**Q: What is a reducer?**\
A reducer is a function that receives the current state and an action,
then calculates the next state.

**Q: What is `dispatch()`?**\
`dispatch()` sends an action to the Redux store so the reducer logic can
process it.

**Q: What is `useSelector()`?**\
`useSelector()` reads a selected value from the Redux store and
subscribes the component to changes in that selected value.

**Q: What is `useDispatch()`?**\
`useDispatch()` gives a component access to the store's dispatch
function so it can dispatch actions.

**Q: Can we mutate state in Redux Toolkit reducers?**\
We can write mutation-like code because Redux Toolkit uses Immer to
produce immutable state updates. We must not mutate the state directly
outside that reducer context.

---

_Study tip: First understand the store → slice → action → dispatch →
reducer → selector flow. Then practise creating a small cart slice
yourself without looking at the example._
