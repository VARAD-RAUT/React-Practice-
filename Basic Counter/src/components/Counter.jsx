import { useState } from "react";

function Counter() {
    
    const [count, setCount] = useState(0);

    const IncreaseCount = () => {
        setCount(count + 1);
    }

    const DecreaseCount = () => {
        setCount(count - 1);
    }

    const reset = () => {
        setCount(0);
    }

    return (
        <>
        <div>
            <h2>Count: {count}</h2>
            <button onClick={IncreaseCount}>Increase</button>
            <br />
            <br />
            <button onClick={DecreaseCount}>Decrease</button>

            <br />
            <br />

            <button onClick={reset}>Reset</button>

        </div>
        
        
        
        </>



    );




}

export default Counter;