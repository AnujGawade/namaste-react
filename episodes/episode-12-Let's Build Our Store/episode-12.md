# Redux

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

- When we click on `Add to Cart` button it `dispatches` an `action`.
- After dispatching an action, it calls a `function` and this function modifies the card.

`button` --> `dispatch(action)` --> `functions` --> `updates the redux/slice`

- What is this function that is modifying the slice, what is this function actually? This function is known as `reducer`.
- When you hit the add button, it dispatches an action which calls the reducer function which modifies/updates the slice of our redux store.

### To read the data

- Now, how can we get the data from the redux store/slice into our cart page.
- For that, we use soemthing known as `selector`.
- This Selector will give us data from our slice to our react component.
- When we use selector, so this phenomenon is known as `subscribing to the store`. 
- Now `subscribing to the store` means it is in sync with my redux store, meaning if the data inside my store changes my react component will update automatically.

