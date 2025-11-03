import { useState } from 'react'

const CounterComponent = () => {
    const [count, setCount] = useState<number>(0);
    const increment = () => setCount(count + 1);
    const decrement = () => setCount(count - 1);
    const reset = () => setCount(0);

        return (
            <>
                <p>Count: {count}</p>
                <button onClick = {increment}>Increment</button>
                <button onClick = {decrement}>Decrement</button>
                <button onClick = {reset}>Reset</button>
            </>
  )
}

export default CounterComponent