# Assignment 9 - Optimizing our App

### 1. When and why do we need lazy()?

- In React, we use lazy() to implement code splitting and load components only when they are needed, instead of loading every component when the application initially renders.
- Consider example of the Swiggy. Suppose a user visits your website. Without lazy loading, if all the components are statically imported, their JavaScript modules become part of initial bundle.
- The problem here is that the user is visiting the homepage, but the application may need to fetch the JavaScript for components that are not correctly being needed.
- This can increase the inital download size and affect loading performance.
- To tackle this React provides a function called `lazy()`. It allows us to dynamically import a component when React first attempts to render it.

```javascript
import { lazy } from 'react';

const Grocery = lazy(() => import('./Grocery'));
```

### 2. What is suspense?

- When React tries to render a lazy-loaded component, the component might not have yet fetched/downloaded.
- So what should React display while waiting?
- That's where `Suspense` comes in.

```javascript
import { lazy, Suspense } from 'react';

const Grocery = lazy(() => import('./Grocery'));

const App = () => {
  return (
    <Suspense fallback={<h1>Loading...</h1>}>
      <Grocery />
    </Suspense>
  );
};

export default App;
```

Here:

- lazy() handles loading the component module.
- Suspense handles displaying a fallback while that module is loading.
- fallback defines what the user sees during loading.

You can use your existing Shimmer component instead of the loading heading.

### 3. Why we got this error : A component suspended while responding to synchronous input. This will cause the UI to be replaced with a loading indicator. To fix, updates that suspend should be wrapped with startTransition? How does suspense fix this error?
