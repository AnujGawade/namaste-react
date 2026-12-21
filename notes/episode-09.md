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

**Finalize the contract** - `What is the input of the Hook` and `What is the output of the Hook`.

### Lazy Loading

- When our App runs it is bundled in a single index.js file. It is Okay. But if our code base or Project becomes big it will be impossible to render everything in single index.js, as it will become Slow. We can see that in the Network Tab in the `js` section.
- So instead of single `index.js` file. We must create different index.js file for each section in project.
- For Example, In case of swiggy we know that it provides multiple services. Like Swiggy Delivery, DineOut and Instamart.
- So, Instead of loading all the services immediately, we will divide them in three sections,and then we will first load the `Delivery` Section. When the `Instamart` is requested then we will Load it.
- When we click on the section which is being lazy loaded then in the network tab, we can see that a new js file is being called. So now we have splitted our components in two JavaScript bundles.

Also Known as :-

- Chunking
- Code Splitting
- Dynamic Bundling
- Lazy Loading
- On-demand Loading - Whenever there is demand meaning whenever the user is going to that particular page then only load that page. Initially We will not load it, only when needed or only when the page is visited.

### Implementation

We will implement it as below:

```javascript
import { lazy } from 'react';

const Component = lazy(() => import('./component-path'));
```

In our case

```javascript
import { lazy } from 'react';

const Grocery = lazy(() => import('./components/Grocery'));
```

- Lazy is a function which is given by react.
- Now, this lazy takes a callback function. Where we write `import`.
  **Remember this import is not the usual import. It is basically a function that takes path of the component.**
- Now when we click the grocery tab and go to the network tab then we can see the application being split in two javascript bundles.
- But it gives us this error `A Component suspended while responding to synchronous input.`
- Now why is this happening?
  - When I reload my page, I will have just one js file, and it does not have any grocery code in it.
  - I am loading the grocery page on demand. When I click on grocery page then the request is made. and throws an error.
  - Now We know that React is very fast. So it tried to load the grocery component but the code was not there so that is why react suspended the rendering.
  - As soon as I click on this grocery it will take some time to fetch data of the grocery, at that particular time, that middle state React tries to render grocery and it is not there, that state causes this error.
  - To handle this React gives us Suspense component.

Now a lot of people say that it's just a one line of code, It can't do much. But, this one line of code has a lot of power init.

```

```
