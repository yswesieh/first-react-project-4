import {useState} from "react";

const Counter = () => {
    const [counter, setCounter] = useState(0);

    const increment = () => {
        setCounter(counter + 1);
    }
    const decrement = () => {
        if (counter <= 0) return;
        setCounter(counter - 1);
    }

    return (
        <div className="my-4 flex justify-center items-center gap-4">
            <button className="w-6 h-6 border rounded-xl flex justify-center items-center bg-blue-100 hover:bg-blue-300" onClick={decrement}>-</button>
            <span>{counter}</span>
            <button className="w-6 h-6 border rounded-xl flex justify-center items-center bg-blue-100 hover:bg-blue-300" onClick={increment}>+</button>
        </div>
    )
}

export default Counter;