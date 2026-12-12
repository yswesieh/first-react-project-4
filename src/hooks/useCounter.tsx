import {useState} from "react";

const useCounter = (intialValue) => {
    const [counter, setCounter] = useState(intialValue);

    const increment = () => {
        setCounter(counter + 1);
    }
    const decrement = () => {
        if (counter <= 0) return;
        setCounter(counter - 1);
    }


    return { counter, increment, decrement };
};
export default useCounter;