import { useState } from "react";

const useCounter = (initValue: number = 0) => {
    const [counter, setCounter] = useState<number>(initValue);

    const increment = () => {
        setCounter((prev) => prev + 1);
    };

    const decrement = () => {
        setCounter((prev) => (prev <= 0 ? prev : prev - 1));
    };

    return { counter, increment, decrement };
};

export default useCounter;
