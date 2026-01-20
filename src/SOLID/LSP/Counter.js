import { useState } from "react"

const Counter = () =>{
    const [count, setCount] = useState(1);
    const increment = ()=>{
        setCount(count +1)
    }
    const decrement = () =>{
        setCount(count-1)
    }
    return(
        <div style={{border:'1px solid black'}}>
        <h6>Count:{count}</h6>
        <button onClick={increment}>Increment</button>
        <button onClick={decrement}>Decrement</button>
        </div>
    )
}

export default Counter;