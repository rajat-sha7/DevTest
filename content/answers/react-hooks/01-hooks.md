=== rh1 | E | What is useState and how does it work?
The `useState` hook is the most fundamental hook in React. It allows functional components to hold and manage local state, a feature that was previously exclusive to class components.

### How it works:
When you call `useState(initialValue)`, it returns an array containing two elements:
1. **The current state:** The value as it exists in the current render cycle.
2. **The setter function:** A function used to update the state and trigger a component re-render.

### Core Concepts:
- **Lazy Initialization:** If your initial state requires heavy computation, you can pass a function `useState(() => expensiveMath())`. This function will only execute once during the initial render.
- **Functional Updates:** If your next state depends on the previous state, always pass a callback to the setter `setCount(prev => prev + 1)`. This prevents bugs caused by stale closures.
- **Immutability:** Always treat state as immutable. Never mutate objects or arrays directly; instead, create a new copy and pass it to the setter.
- **Batching:** React 18 automatically batches multiple consecutive state updates into a single re-render to optimize performance.
--- code
import React, { useState } from 'react';

export default function UserProfile() {
  // Basic primitive state
  const [isEditing, setIsEditing] = useState(false);
  
  // Object state - remember to spread previous state!
  const [user, setUser] = useState({
    name: 'Jane Doe',
    role: 'Developer',
    age: 28
  });

  // Lazy initialization for expensive calculations
  const [complexData, setComplexData] = useState(() => {
    // This only runs on the very first render
    return Array.from({ length: 1000 }, (_, i) => i);
  });

  const handleUpdateAge = () => {
    // ✅ Correct: Using functional update and spreading old state
    setUser(prevUser => ({
      ...prevUser,
      age: prevUser.age + 1
    }));
  };

  return (
    <div className="p-6 border rounded-xl shadow-sm bg-white">
      <h2 className="text-2xl font-bold mb-4">{user.name}'s Profile</h2>
      
      <div className="space-y-2 mb-6">
        <p><span className="font-semibold">Role:</span> {user.role}</p>
        <p><span className="font-semibold">Age:</span> {user.age}</p>
      </div>

      <button 
        onClick={handleUpdateAge}
        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
      >
        Celebrate Birthday
      </button>
    </div>
  );
}

=== rh2 | M | What is useEffect and what are its common use cases?
`useEffect` is the mechanism for handling side effects in functional components. A "side effect" is any operation that affects something outside the scope of the function being executed, such as data fetching, manual DOM manipulation, or setting up subscriptions.

### The Dependency Array:
The second argument to `useEffect` controls when the effect runs:
- **No array:** Runs after EVERY render.
- **Empty array `[]`:** Runs exactly ONCE after the initial render (like `componentDidMount`).
- **Array with variables `[var1, var2]`:** Runs on initial render AND whenever any variable in the array changes between renders.

### The Cleanup Function:
Effects can optionally return a cleanup function. React runs this cleanup function before the component unmounts, and before re-running the effect on subsequent renders. This is crucial for preventing memory leaks (e.g., removing event listeners, clearing intervals, or aborting fetch requests).
--- code
import React, { useState, useEffect } from 'react';

export default function LiveDataTracker({ userId }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [windowWidth, setWindowWidth] = useState(0);

  // Effect 1: Data Fetching (Runs when userId changes)
  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    async function fetchUserData() {
      try {
        const response = await fetch(`/api/users/${userId}`);
        const result = await response.json();
        
        // Prevent state update if component unmounted while fetching
        if (isMounted) {
          setData(result);
          setLoading(false);
        }
      } catch (error) {
        console.error("Fetch failed", error);
      }
    }

    fetchUserData();

    // Cleanup: Abort fetch or ignore result if unmounted
    return () => {
      isMounted = false;
    };
  }, [userId]); // Dependency array

  // Effect 2: Subscriptions (Runs once on mount)
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    
    // Setup
    window.addEventListener('resize', handleResize);
    handleResize(); // Initial measurement

    // Cleanup
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (loading) return <div>Loading user data...</div>;

  return (
    <div>
      <h3>User Data: {JSON.stringify(data)}</h3>
      <p>Current window width: {windowWidth}px</p>
    </div>
  );
}

=== rh3 | H | What is useContext and how does it prevent prop drilling?
`useContext` provides a way to pass data through the component tree without having to pass props down manually at every level (a problem known as "prop drilling").

### How it works:
1. **Create Context:** Use `React.createContext(defaultValue)` to create a context object.
2. **Provide Context:** Wrap your component tree in a `<MyContext.Provider value={data}>` to broadcast the data to all descendants.
3. **Consume Context:** Any descendant component can call `useContext(MyContext)` to instantly access the provided value.

### Common Use Cases:
- **Global Theme:** Toggling between light and dark mode across the entire app.
- **Authentication:** Keeping track of the currently logged-in user and their permissions.
- **Localization:** Providing translation dictionaries and current language preferences.

*Note: Overusing context for rapidly changing state can cause performance issues, as every consumer re-renders when the context value changes.*
--- code
import React, { createContext, useContext, useState } from 'react';

// 1. Create the Context
const ThemeContext = createContext({
  theme: 'light',
  toggleTheme: () => {},
});

// 2. Create a Provider Component
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// 3. Consume the Context deeply in the tree
function ThemeToggleButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  
  return (
    <button 
      onClick={toggleTheme}
      className={
        theme === 'light' 
          ? 'bg-gray-800 text-white px-4 py-2 rounded' 
          : 'bg-white text-gray-800 px-4 py-2 rounded border'
      }
    >
      Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
    </button>
  );
}

// Usage in App
export default function App() {
  return (
    <ThemeProvider>
      <div className="p-8">
        <h1 className="text-3xl mb-4">Context Example</h1>
        <ThemeToggleButton />
      </div>
    </ThemeProvider>
  );
}

=== rh4 | M | What is useReducer and when should you use it over useState?
`useReducer` is an alternative to `useState` that is deeply inspired by Redux. It is designed for managing complex state objects or state logic that involves multiple sub-values or interconnected updates.

### The Architecture:
- **State:** The data object representing your component's state.
- **Action:** An object describing *what* happened (e.g., `{ type: 'ADD_ITEM', payload: item }`).
- **Reducer:** A pure function `(state, action) => newState` that determines how the state changes based on the action.
- **Dispatch:** The function you call from your UI to send an action to the reducer.

### When to choose useReducer:
1. When the next state depends heavily on the previous state.
2. When state transitions are complex and involve multiple variables (e.g., fetching data: handling `loading`, `data`, and `error` states simultaneously).
3. When you want to decouple state logic from the component rendering to make it easier to test.
--- code
import React, { useReducer } from 'react';

// 1. Define initial state
const initialState = {
  data: [],
  loading: false,
  error: null
};

// 2. Define the reducer function (Pure, predictable logic)
function dataReducer(state, action) {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, loading: true, error: null };
    case 'FETCH_SUCCESS':
      return { ...state, loading: false, data: action.payload };
    case 'FETCH_ERROR':
      return { ...state, loading: false, error: action.payload };
    case 'DELETE_ITEM':
      return { 
        ...state, 
        data: state.data.filter(item => item.id !== action.payload) 
      };
    default:
      return state;
  }
}

export default function DataDashboard() {
  // 3. Initialize the hook
  const [state, dispatch] = useReducer(dataReducer, initialState);

  const handleFetch = async () => {
    dispatch({ type: 'FETCH_START' });
    try {
      // Simulated API Call
      const res = await new Promise(r => setTimeout(() => r([{ id: 1, name: 'Item A' }]), 1000));
      dispatch({ type: 'FETCH_SUCCESS', payload: res });
    } catch (err) {
      dispatch({ type: 'FETCH_ERROR', payload: 'Failed to load' });
    }
  };

  return (
    <div className="p-6 border rounded-xl">
      <button 
        onClick={handleFetch} 
        disabled={state.loading}
        className="bg-purple-600 text-white px-4 py-2 rounded"
      >
        {state.loading ? 'Loading...' : 'Fetch Data'}
      </button>

      {state.error && <p className="text-red-500 mt-4">{state.error}</p>}
      
      <ul className="mt-4 space-y-2">
        {state.data.map(item => (
          <li key={item.id} className="flex justify-between p-3 bg-gray-50 rounded">
            {item.name}
            <button onClick={() => dispatch({ type: 'DELETE_ITEM', payload: item.id })}>
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

=== rh5 | E | What is useCallback and how does it optimize performance?
`useCallback` returns a memoized version of a callback function that only changes if one of its dependencies has changed.

### The Problem it Solves:
In React, every time a component re-renders, all functions declared inside it are re-created. While this is fast and usually not a problem, it becomes a severe performance issue if you pass these functions as props to tightly-optimized child components (components wrapped in `React.memo`). Because the function reference is new, `React.memo` thinks the props have changed and forces the child to re-render, defeating the purpose of the optimization.

### How useCallback fixes it:
By wrapping the function in `useCallback(fn, deps)`, React caches the function instance. On subsequent renders, React returns the exact same cached function as long as the dependencies haven't changed, preserving referential equality and allowing `React.memo` to skip unnecessary child renders.
--- code
import React, { useState, useCallback, memo } from 'react';

// Heavily optimized child component
const ExpensiveChart = memo(function ExpensiveChart({ data, onDataPointClick }) {
  console.log("ExpensiveChart rendered! (Imagine this takes 500ms)");
  
  return (
    <div className="p-4 bg-slate-100 rounded-lg mt-4">
      <h3 className="font-bold">Complex Chart</h3>
      <button 
        onClick={() => onDataPointClick('Point A')}
        className="mt-2 bg-slate-300 px-3 py-1 rounded"
      >
        Click Data Point
      </button>
    </div>
  );
});

export default function Dashboard() {
  const [count, setCount] = useState(0);
  const [chartData] = useState([1, 2, 3]); // Static for example

  // ✅ Without useCallback, this function is re-created on every 'count' update,
  // breaking the ExpensiveChart's memoization and causing lag.
  // With useCallback, the reference stays exactly the same.
  const handleChartClick = useCallback((point) => {
    console.log(`Clicked on ${point}`);
    // Note: If this function used 'count', it MUST be in the dependency array!
  }, []);

  return (
    <div className="p-6 border rounded-xl">
      <h2 className="text-2xl mb-4">Counter: {count}</h2>
      <button 
        onClick={() => setCount(c => c + 1)}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Update Counter (Fast)
      </button>

      {/* This chart will NOT re-render when count changes! */}
      <ExpensiveChart 
        data={chartData} 
        onDataPointClick={handleChartClick} 
      />
    </div>
  );
}

=== rh6 | H | What is useMemo and when is it necessary?
`useMemo` is a performance optimization hook that allows you to "memoize" (cache) the result of an expensive calculation between renders.

### How it works:
You pass a "create" function and an array of dependencies. `useMemo` will only recompute the memoized value when one of the dependencies has changed. If the dependencies are identical to the last render, it skips the calculation and returns the cached result.

### When to use it:
1. **Expensive Math/Processing:** If you are filtering a list of 10,000 items, parsing a massive string, or running a complex algorithm, you don't want to repeat that work on every single render.
2. **Referential Equality:** If you need to pass an object or array down to an optimized child component (`React.memo`), wrapping the object creation in `useMemo` ensures the reference remains the same, preventing unnecessary child renders.

*Warning: Don't use `useMemo` for trivial calculations (like `a + b`). The overhead of the hook itself is higher than the math.*
--- code
import React, { useState, useMemo } from 'react';

export default function ProductFilter({ products }) {
  const [filterText, setFilterText] = useState('');
  const [isDarkTheme, setIsDarkTheme] = useState(false);

  // 🚨 EXPENSIVE OPERATION
  // Without useMemo, typing in the input OR toggling the theme
  // would cause this entire array to be re-filtered.
  // With useMemo, changing the theme skips this heavy calculation entirely.
  const filteredProducts = useMemo(() => {
    console.log("Running expensive filter operation...");
    
    // Artificial delay to simulate heavy processing
    const start = performance.now();
    while (performance.now() - start < 100) {
      // blocking loop
    }

    return products.filter(product => 
      product.name.toLowerCase().includes(filterText.toLowerCase())
    );
  }, [products, filterText]); // Only re-run if products list or filter string changes

  return (
    <div className={isDarkTheme ? 'bg-gray-900 text-white p-6' : 'bg-white text-black p-6'}>
      <div className="flex gap-4 mb-6">
        <input 
          type="text" 
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          placeholder="Search products..."
          className="border p-2 rounded text-black"
        />
        <button 
          onClick={() => setIsDarkTheme(!isDarkTheme)}
          className="bg-purple-600 text-white px-4 py-2 rounded"
        >
          Toggle Theme (Instant)
        </button>
      </div>

      <ul className="space-y-2">
        {filteredProducts.map(p => (
          <li key={p.id} className="p-3 border rounded">{p.name} - ${p.price}</li>
        ))}
      </ul>
    </div>
  );
}

=== rh7 | E | What is useRef and what are its two main use cases?
`useRef` is a hook that returns a mutable object with a `.current` property. The value in `.current` is preserved across re-renders.

### The Two Main Superpowers of useRef:

1. **Accessing DOM Elements (The "React" way to avoid document.getElementById):**
When you pass a ref object to a React element as a `ref` attribute (e.g., `<input ref={myRef} />`), React will automatically assign the actual DOM node to `myRef.current`. This allows you to directly call DOM APIs like `.focus()`, `.play()`, or `.scrollIntoView()`.

2. **Holding Mutable State Without Triggering Renders:**
Unlike `useState`, changing the `.current` value of a ref **does not** cause the component to re-render. This makes it perfect for storing background data, tracking timeouts/intervals, or keeping track of how many times a component has rendered without causing an infinite loop.
--- code
import React, { useRef, useState, useEffect } from 'react';

export default function VideoPlayerAndTracker() {
  // 1. Ref for DOM Access
  const videoRef = useRef(null);
  
  // 2. Ref for tracking mutable data without rendering
  const playCountRef = useRef(0);
  
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayPause = () => {
    if (isPlaying) {
      videoRef.current.pause(); // Direct DOM manipulation
      setIsPlaying(false);
    } else {
      videoRef.current.play(); // Direct DOM manipulation
      setIsPlaying(true);
      
      // Increment tracking counter silently without causing a re-render
      playCountRef.current += 1;
      console.log(`Video has been played ${playCountRef.current} times.`);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-lg">
      {/* Attach the ref to the DOM element */}
      <video 
        ref={videoRef}
        className="w-full rounded-lg mb-4 bg-black"
        src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
        onEnded={() => setIsPlaying(false)}
      />
      
      <div className="flex justify-between items-center">
        <button 
          onClick={handlePlayPause}
          className="px-6 py-2 bg-indigo-600 text-white rounded-full font-bold hover:bg-indigo-700 transition"
        >
          {isPlaying ? 'Pause' : 'Play Video'}
        </button>
        
        <p className="text-gray-500 text-sm">
          Play clicks: {playCountRef.current}
        </p>
      </div>
    </div>
  );
}

=== rh8 | M | What is useLayoutEffect and how does it differ from useEffect?
`useLayoutEffect` has the exact same signature as `useEffect`, but it differs crucially in *when* it fires during the React render cycle.

### The Timing Difference:
- **`useEffect` (Asynchronous):** Fires *after* React has updated the DOM, and *after* the browser has painted those changes to the screen. It is non-blocking, ensuring your app stays fast and responsive. Use this 99% of the time.
- **`useLayoutEffect` (Synchronous):** Fires *after* React has updated the DOM, but **BEFORE** the browser has a chance to paint those changes to the screen. React will wait for your code inside `useLayoutEffect` to finish running before the user sees anything.

### When to use useLayoutEffect:
You should only use it when you need to read layout measurements from the DOM (e.g., getting an element's height, width, or scroll position) and then immediately trigger a synchronous re-render to adjust the UI. Using `useEffect` for this causes a visible "flicker" because the user sees the initial paint, and then the corrected paint.
--- code
import React, { useState, useLayoutEffect, useRef } from 'react';

export default function TooltipFlickerFix() {
  const [show, setShow] = useState(false);
  const [tooltipHeight, setTooltipHeight] = useState(0);
  const tooltipRef = useRef(null);

  // 🚨 If this were useEffect, you would see a visible FLICKER.
  // The tooltip would render at Y=0, the browser would paint it,
  // THEN the effect would run, set the height, and it would jump up.
  // 
  // ✅ With useLayoutEffect, it measures the DOM and updates the height
  // BEFORE the browser ever paints to the screen. No flicker!
  useLayoutEffect(() => {
    if (show && tooltipRef.current) {
      const { height } = tooltipRef.current.getBoundingClientRect();
      setTooltipHeight(height);
    }
  }, [show]);

  return (
    <div className="p-12 flex justify-center items-center h-64">
      <div className="relative inline-block">
        <button 
          onMouseEnter={() => setShow(true)}
          onMouseLeave={() => setShow(false)}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg font-bold hover:bg-blue-700 transition"
        >
          Hover over me
        </button>

        {show && (
          <div 
            ref={tooltipRef}
            // We dynamically adjust the top position based on its own measured height
            style={{ top: `-${tooltipHeight + 10}px` }}
            className="absolute left-0 w-48 p-3 bg-gray-900 text-white text-sm rounded-lg shadow-xl"
          >
            This tooltip measures its own height perfectly before you ever see it!
          </div>
        )}
      </div>
    </div>
  );
}

=== rh9 | H | What is useImperativeHandle?
`useImperativeHandle` is an advanced hook used to customize the instance value that is exposed to parent components when using a `ref`.

### The Problem:
Normally, when you pass a `ref` down to a custom child component using `forwardRef`, the parent gets complete, raw access to the underlying DOM node (like `<input>`). Sometimes, you don't want the parent to have full access to the DOM node; you only want to expose a specific set of controlled methods (an "imperative API").

### The Solution:
`useImperativeHandle(ref, createHandle)` allows the child component to intercept the ref and dictate exactly what object is bound to `ref.current` in the parent.

### Common Use Cases:
- Hiding raw DOM nodes and exposing only `.focus()` or `.scrollIntoView()`.
- Building complex UI components (like Modals or Drawers) where the parent needs to trigger `.open()` or `.close()` programmatically without relying on state props.
--- code
import React, { useRef, useImperativeHandle, forwardRef, useState } from 'react';

// 1. Child Component uses forwardRef and useImperativeHandle
const CustomModal = forwardRef((props, ref) => {
  const [isOpen, setIsOpen] = useState(false);

  // We define exactly what the parent is allowed to do via the ref
  useImperativeHandle(ref, () => ({
    openModal: () => setIsOpen(true),
    closeModal: () => setIsOpen(false),
    // The parent CANNOT access the raw <div> or internal state directly!
  }));

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center backdrop-blur-sm z-50">
      <div className="bg-white p-8 rounded-2xl shadow-2xl max-w-sm w-full text-center">
        <h2 className="text-2xl font-bold mb-4">Imperative Modal</h2>
        <p className="text-gray-600 mb-6">Controlled entirely via refs!</p>
        <button 
          onClick={() => setIsOpen(false)}
          className="bg-red-500 text-white px-6 py-2 rounded-lg font-semibold w-full hover:bg-red-600"
        >
          Close Internally
        </button>
      </div>
    </div>
  );
});

// 2. Parent Component
export default function App() {
  // Create a ref to hold the imperative handle from the child
  const modalRef = useRef();

  return (
    <div className="p-12 text-center">
      <h1 className="text-3xl font-extrabold mb-8">Parent Component</h1>
      
      <button 
        // Calling the custom method exposed by useImperativeHandle
        onClick={() => modalRef.current.openModal()}
        className="bg-indigo-600 text-white px-8 py-4 rounded-xl shadow-lg font-bold text-lg hover:bg-indigo-700 transition"
      >
        Open Modal from Parent
      </button>

      <CustomModal ref={modalRef} />
    </div>
  );
}

=== rh10 | M | What is useDebugValue?
`useDebugValue` is a specialized hook designed purely for improving the developer experience. It allows you to display custom, readable labels for your custom hooks inside the React Developer Tools extension.

### Why it exists:
When you build complex custom hooks (e.g., `useAuth`, `useMediaQuery`), React DevTools just shows a nested list of the internal hooks (like `useState` and `useEffect`) that make up your custom hook. It can be hard to tell what the custom hook is actually doing at a glance.

By calling `useDebugValue(label)`, you can inject a clear string representation of the hook's current status directly into the DevTools UI.

### Formatting (Optional):
If calculating the debug label is computationally expensive, you can pass an optional formatting function as the second argument: `useDebugValue(date, date => date.toDateString())`. The formatter is ONLY called if the React DevTools are actively open and inspecting the component.
--- code
import React, { useState, useEffect, useDebugValue } from 'react';

// A custom hook for tracking online status
function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // ✅ The Magic! 
  // If you open React DevTools and inspect a component using this hook,
  // you will see "OnlineStatus: '🌐 Connected'" instead of just "State: true".
  useDebugValue(isOnline ? '🌐 Connected' : '📵 Offline');

  return isOnline;
}

export default function App() {
  const isOnline = useOnlineStatus();

  return (
    <div className="p-8 max-w-md mx-auto text-center border rounded-xl shadow-sm mt-12">
      <h2 className="text-2xl font-bold mb-4">Network Status</h2>
      
      <div className={
        `p-4 rounded-lg font-bold text-xl ${isOnline ? 'bg-green-100 text-green-800 border-green-300' : 'bg-red-100 text-red-800 border-red-300'} border`
      }>
        {isOnline ? 'You are Online' : 'You are Offline'}
      </div>

      <p className="text-sm text-gray-500 mt-6">
        *Open React DevTools and inspect this component to see useDebugValue in action.*
      </p>
    </div>
  );
}

=== rh11 | E | What is the new `use` API in React 19?
The `use` API is a revolutionary new feature in React 19 that allows you to read the value of a resource—like a Promise or Context—directly inside the render function of a component or a custom hook.

### Key Capabilities:
- **First-Class Promises:** You can pass a Promise directly to `use(promise)`. React will suspend the component until the Promise resolves. This eliminates the need to manually track `loading` state or use `useEffect` for data fetching.
- **Conditional Context:** Unlike `useContext`, which must be called at the top level of a component, `use(Context)` can be called conditionally (e.g., inside an `if` statement or a loop).
- **Integration with Suspense:** When a component is suspended via `use`, React climbs the tree to find the nearest `<Suspense>` boundary and displays its fallback UI.
--- code
import React, { use, Suspense } from 'react';

// A mock asynchronous data fetcher
const fetchUser = async (id) => {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  return res.json();
};

// We create the promise outside or pass it in as a prop
const userPromise = fetchUser(1);

function UserProfile({ promise }) {
  // 🚀 The Magic of 'use'!
  // The component completely halts here until the promise resolves.
  // No need for useState or useEffect for data fetching.
  const user = use(promise);

  return (
    <div className="p-6 bg-white border rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold">{user.name}</h2>
      <p className="text-gray-600">{user.email}</p>
    </div>
  );
}

export default function App() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-extrabold mb-6">React 19 'use' API</h1>
      
      {/* Suspense catches the promise and displays the fallback */}
      <Suspense fallback={<div className="text-blue-500 font-bold animate-pulse">Loading User Data...</div>}>
        <UserProfile promise={userPromise} />
      </Suspense>
    </div>
  );
}

=== rh12 | H | What is useActionState in React 19?
`useActionState` (formerly `useFormState` in preview builds) is a React 19 hook designed to dramatically simplify form submissions and Server Actions. It allows you to update component state based on the result of an asynchronous action, perfectly tying together the form's submission lifecycle.

### How it works:
It takes an action function and an initial state, returning an array with:
1. **The current state:** (e.g., error messages or success payloads from the server).
2. **A new action function:** You pass this directly to the `<form action={...}>` attribute.
3. **A pending boolean:** A flag indicating if the action is currently executing.

### Why it's a game changer:
Historically, managing forms meant tracking `isLoading`, `error`, and `success` states manually with multiple `useState` calls and a complex `onSubmit` handler. `useActionState` handles the entire lifecycle for you natively, even automatically resetting the form upon a successful submission.
--- code
import React, { useActionState } from 'react';

// Simulated Server Action
async function subscribeAction(previousState, formData) {
  const email = formData.get('email');
  
  // Simulate network latency
  await new Promise(r => setTimeout(r, 1500));
  
  if (!email.includes('@')) {
    return { success: false, message: 'Invalid email address.' };
  }
  
  return { success: true, message: `Successfully subscribed ${email}!` };
}

export default function NewsletterForm() {
  // Initializing useActionState
  // Returns: [currentState, boundAction, isPending]
  const [state, formAction, isPending] = useActionState(subscribeAction, null);

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-slate-50 border rounded-2xl shadow-sm">
      <h2 className="text-2xl font-bold mb-6">Join our Newsletter</h2>
      
      {/* We pass the bound action directly to the form */}
      <form action={formAction} className="space-y-4">
        <input 
          type="email" 
          name="email" 
          placeholder="Enter your email"
          required
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
        />
        
        <button 
          type="submit" 
          disabled={isPending}
          className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg disabled:bg-blue-300 disabled:cursor-not-allowed transition-colors"
        >
          {isPending ? 'Subscribing...' : 'Subscribe Now'}
        </button>
      </form>

      {/* Status Messages rendered from the state */}
      {state && (
        <div className={`mt-4 p-4 rounded-lg ${state.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {state.message}
        </div>
      )}
    </div>
  );
}

=== rh13 | E | What is useFormStatus in React 19?
`useFormStatus` is a hook that gives you deep visibility into the status of the parent `<form>` it is rendered within. It is specifically designed to work seamlessly with React 19's new form actions.

### The Core Benefit:
In the past, if you wanted a deeply nested submit button to know if the form was currently loading so it could show a spinner or disable itself, you had to pass an `isLoading` prop all the way down the tree (prop drilling) or use a custom Context.

`useFormStatus` reads the form status natively from the DOM context. You simply call it inside any component that is rendered *inside* a form, and it provides:
- `pending`: Boolean indicating if the form is currently submitting.
- `data`: The FormData object currently being submitted.
- `method`: The HTTP method (e.g., 'post' or 'get').
- `action`: A reference to the action function being executed.
--- code
import React, { useFormStatus } from 'react';

// 1. A deeply nested UI component
// Notice it does NOT take any props related to loading state!
function SubmitButton() {
  // 🚀 Reads the pending state automatically from the nearest parent <form>
  const { pending } = useFormStatus();

  return (
    <button 
      type="submit" 
      disabled={pending}
      className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold shadow disabled:bg-indigo-300 transition-all"
    >
      {pending ? (
        <span className="flex items-center gap-2">
          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          Saving...
        </span>
      ) : 'Save Changes'}
    </button>
  );
}

// Simulated submission action
async function submitAction(formData) {
  await new Promise(r => setTimeout(r, 2000));
  console.log("Saved:", formData.get('username'));
}

export default function ProfileForm() {
  return (
    <div className="p-8 border rounded-2xl max-w-sm">
      <h2 className="text-xl font-bold mb-4">Edit Profile</h2>
      
      {/* 2. The Parent Form */}
      <form action={submitAction} className="space-y-4">
        <input 
          type="text" 
          name="username" 
          placeholder="Username"
          className="w-full p-2 border rounded-lg"
        />
        
        {/* The child button will automatically know when this form is submitting */}
        <SubmitButton />
      </form>
    </div>
  );
}

=== rh14 | M | What is useOptimistic in React 19?
`useOptimistic` is a powerful hook for creating highly responsive "optimistic UIs". An optimistic UI immediately updates the screen to show what the user expects *before* the server has actually confirmed the action, making the app feel instantly fast.

### How it works:
It takes the current true state from the server and an update function. It returns an "optimistic state" and an `addOptimistic` function.

When a user takes an action (like "Liking" a post), you call `addOptimistic(newValue)`. React will immediately re-render using the optimistic state. While the actual background network request is happening, the user sees the immediate result. Once the network request finishes and updates the true state, React discards the optimistic state and syncs to the truth.

### Error Handling:
If the network request fails, React seamlessly drops the optimistic state and reverts back to the true state, essentially undoing the action automatically.
--- code
import React, { useState, useOptimistic } from 'react';

// Simulated server action
async function likePostAction(postId, currentLikes) {
  await new Promise(r => setTimeout(r, 1000));
  // Simulate a random server failure 20% of the time
  if (Math.random() < 0.2) throw new Error("Network failed");
  return currentLikes + 1;
}

export default function SocialPost() {
  // 1. The True State (from the server)
  const [trueLikes, setTrueLikes] = useState(10);

  // 2. The Optimistic Hook
  // It merges the true state with any temporary optimistic updates
  const [optimisticLikes, addOptimisticLike] = useOptimistic(
    trueLikes,
    // The update function: how the state should change optimistically
    (state, amount) => state + amount
  );

  // 3. The Action Handler
  const handleLike = async () => {
    // A. INSTANTLY update the UI without waiting for the server
    addOptimisticLike(1);

    try {
      // B. Actually perform the slow server request
      const newTrueLikes = await likePostAction('post-123', trueLikes);
      // C. Update the true state upon success
      setTrueLikes(newTrueLikes);
    } catch (error) {
      // D. If it fails, we don't update the true state.
      // React will automatically revert 'optimisticLikes' back to 'trueLikes'
      console.error("Failed to like post");
    }
  };

  return (
    <div className="p-6 border rounded-2xl max-w-sm bg-white shadow-sm">
      <h3 className="text-xl font-bold mb-2">Just launched my new app! 🚀</h3>
      <p className="text-slate-500 mb-6">It's incredibly fast thanks to React 19.</p>
      
      {/* We display the optimistic state so the UI feels instant */}
      <form action={handleLike}>
        <button 
          type="submit"
          className="flex items-center gap-2 px-4 py-2 bg-pink-50 text-pink-600 rounded-full font-bold hover:bg-pink-100 transition-colors"
        >
          ❤️ {optimisticLikes} Likes
        </button>
      </form>
    </div>
  );
}
