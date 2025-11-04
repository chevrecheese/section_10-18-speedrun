import { useState, useEffect } from "react";

function useCounter(initialCount) {
	const [count, setCount] = useState(initialCount);
	const [valToAdd, setValToAdd] = useState(0);

	useEffect(() => {
		console.log(count);
	}, [count]);

	const increment = () => {
		setCount((curr) => curr + 1);
	};

	const decrement = () => {
		setCount((curr) => curr - 1);
	};

	const addVal = () => {
		setCount((curr) => curr + valToAdd);
		setValToAdd(0);
	};

	return {
		count,
		increment,
		decrement,
		valToAdd,
		setValToAdd,
		addVal,
	};
}

export default useCounter;
