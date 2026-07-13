export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export const quizQuestions: Question[] = [
  {
    id: 1,
    question: "What is the purpose of React.memo and how does it differ from useMemo?",
    options: [
      "React.memo memoizes component rendering, useMemo memoizes computed values",
      "They are exactly the same thing",
      "React.memo is for hooks, useMemo is for components",
      "React.memo prevents all re-renders, useMemo prevents function calls"
    ],
    correctAnswer: 0,
    explanation: "React.memo is a HOC that memoizes the entire component to prevent re-renders when props haven't changed. useMemo is a hook that memoizes a computed value. React.memo does shallow comparison of props, while useMemo requires explicit dependency array."
  },
  {
    id: 2,
    question: "Explain the difference between controlled and uncontrolled components in React.",
    options: [
      "Controlled components have state managed by React, uncontrolled components manage their own state via DOM",
      "Uncontrolled components are faster than controlled components",
      "Controlled components can only be used with class components",
      "There is no difference, they are just different names for the same thing"
    ],
    correctAnswer: 0,
    explanation: "Controlled components have their state managed by React through props and callbacks. Uncontrolled components manage their own state in the DOM and you access values using refs. Controlled components are generally preferred for better predictability."
  },
  {
    id: 3,
    question: "What happens when you call setState multiple times synchronously in React?",
    options: [
      "Each setState call triggers a separate re-render immediately",
      "React batches the setState calls and performs a single re-render",
      "Only the last setState call is executed",
      "React throws an error"
    ],
    correctAnswer: 1,
    explanation: "React batches multiple setState calls within the same event handler or lifecycle method. This is an optimization that prevents unnecessary re-renders. In React 18+, automatic batching happens even outside event handlers."
  },
  {
    id: 4,
    question: "What is the Virtual DOM and why does React use it?",
    options: [
      "A virtual representation of the real DOM that React uses to optimize updates",
      "A copy of the DOM stored in memory for faster access",
      "A separate DOM that runs in a web worker",
      "A feature that allows React to work without a real DOM"
    ],
    correctAnswer: 0,
    explanation: "The Virtual DOM is React's in-memory representation of the real DOM. React compares the new Virtual DOM with the previous one (diffing), then updates only the changed parts in the real DOM. This minimizes expensive DOM operations."
  },
  {
    id: 5,
    question: "Explain the concept of 'lifting state up' in React and when you should use it.",
    options: [
      "Moving state from child components to parent components when multiple children need to share state",
      "Moving state from parent to child components",
      "A performance optimization technique",
      "A way to avoid using Redux"
    ],
    correctAnswer: 0,
    explanation: "Lifting state up means moving state to the nearest common ancestor of components that need to share that state. This allows sibling components to communicate through their parent. It's a fundamental pattern for managing shared state in React."
  },
  {
    id: 6,
    question: "What are the differences between useCallback and useMemo hooks?",
    options: [
      "useCallback memoizes functions, useMemo memoizes values",
      "useCallback is faster than useMemo",
      "useMemo can only be used with class components",
      "They are identical and can be used interchangeably"
    ],
    correctAnswer: 0,
    explanation: "useCallback returns a memoized function that only changes if dependencies change. useMemo returns a memoized value. useCallback is essentially useMemo but specifically for functions. Both help prevent unnecessary re-renders and recalculations."
  },
  {
    id: 7,
    question: "What is the purpose of the key prop in React lists and what happens if you use array index as key?",
    options: [
      "Keys help React identify which items have changed; using index can cause bugs with reordering or filtering",
      "Keys are only for performance optimization and have no functional impact",
      "Using array index as key is the best practice",
      "Keys are required only when using map() function"
    ],
    correctAnswer: 0,
    explanation: "Keys help React identify which items have changed, been added, or removed. Using array indices as keys is problematic when the list can be reordered, filtered, or have items added/removed, as it can cause state bugs and performance issues. Use unique, stable identifiers instead."
  },
  {
    id: 8,
    question: "Explain how React Fiber works and why it was introduced.",
    options: [
      "Fiber is React's new reconciliation engine that enables incremental rendering and better prioritization of updates",
      "Fiber is a performance optimization that makes React 10x faster",
      "Fiber is a way to manage component state",
      "Fiber is only used in React Native"
    ],
    correctAnswer: 0,
    explanation: "React Fiber is the new reconciliation engine introduced in React 16. It breaks rendering work into small units of work (fibers) that can be paused, prioritized, and resumed. This enables features like error boundaries, Suspense, and better handling of concurrent updates."
  },
  {
    id: 9,
    question: "What is the difference between shallow and deep equality checks in React?",
    options: [
      "Shallow checks only compare top-level properties, deep checks compare nested properties recursively",
      "Deep checks are always faster than shallow checks",
      "React always performs deep equality checks",
      "Shallow checks are only used in class components"
    ],
    correctAnswer: 0,
    explanation: "Shallow equality checks only compare the first level of properties. Deep equality recursively compares all nested properties. React.memo and shouldComponentUpdate use shallow comparison by default. Deep comparison is more thorough but slower."
  },
  {
    id: 10,
    question: "What is the purpose of useRef and how is it different from useState?",
    options: [
      "useRef returns a mutable object that persists across renders but doesn't trigger re-renders; useState triggers re-renders",
      "useRef and useState are interchangeable",
      "useRef is only for accessing DOM elements",
      "useState is faster than useRef"
    ],
    correctAnswer: 0,
    explanation: "useRef returns a mutable object with a .current property that persists across renders. Unlike useState, updating a ref doesn't trigger a re-render. useRef is useful for storing mutable values like timers, DOM access, or keeping track of previous values."
  }
];

export const totalMarks = 100;
export const marksPerQuestion = totalMarks / quizQuestions.length;
