import Button from "../components/Button";
import { useReducer } from "react";
import Panel from "../components/Panel";
import useCounter from "../hooks/use-counter";
import { produce } from "immer";

const INCREMENT_COUNT = "increment";
const DECREMENT_COUNT = "decrement";
const SET_VAL_TO_ADD = "set-val-to-add";
const ADD_VAL_TO_COUNT = "add-val-to-count";

/**
 *
 * @param {object} state - current state obj
 * @param {any} action - 0-1 param we pass into dispatch(). If pass more than 1 arg in, all others get discarded
 * 						 convention to pass an obj. of structure {type: string, payload: any} that tells reducer
 * 						 which piece of state to change and value of change
 * @return {object} state - new update state. If no return, state will be undefined
 */
const reducer = (state, action) => {
	// no async/await, no requests, no promises, no outside variables

	switch (action.type) {
		case INCREMENT_COUNT:
			// return {
			// 	...state,
			// 	count: state.count + 1,
			// };

			// immer lets us change state directly instead of returning state obj
			state.count += 1;
			return;
		case DECREMENT_COUNT:
			state.count -= 1;
			return;
		case SET_VAL_TO_ADD:
			state.valToAdd = action.payload;
			return;
		case ADD_VAL_TO_COUNT:
			state.count += state.valToAdd;
			state.valToAdd = 0;
			return;
		default:
			// can either throw an error bc we shouldn't fall into default case, or return current state
			// return state;
			return;
	}
};

function CounterPage({ initialCount }) {
	// const { count, increment, decrement, valToAdd, setValToAdd, addVal } = useCounter;

	// useReducer is the equivalent of storing all pieces of state in one state object,
	// and all setters/state update fns in one dispatch fn
	// 2nd arg to useReducer is obj of initial states
	const [state, dispatch] = useReducer(produce(reducer), {
		// wrap reducer in produce() from immer lib
		count: initialCount,
		valToAdd: 0,
	});

	const increment = () => {
		dispatch({ type: INCREMENT_COUNT, payload: 1 });
	};

	const decrement = () => {
		dispatch({ type: DECREMENT_COUNT, payload: 1 });
	};

	const handleChange = (event) => {
		const val = parseInt(event.target.value) || 0;
		// setValToAdd(val);
		dispatch({
			type: SET_VAL_TO_ADD,
			payload: val,
		});
	};

	const handleSubmit = (event) => {
		event.preventDefault(); // prevent the form from submitting to BE server & refreshing the page
		// addVal();
		dispatch({
			type: ADD_VAL_TO_COUNT,
		});
	};

	return (
		<Panel className='m-3 font-mono !w-100 !bg-lime-700 text-rose-200'>
			<h1 className='font-semibold text-lg mb-2'>Count is: {state.count}</h1>
			<div className='flex flex-row'>
				<Button className='mr-3 !py-0' onClick={increment} rounded>
					+
				</Button>
				<Button onClick={decrement} rounded>
					-
				</Button>
			</div>

			<form onSubmit={handleSubmit}>
				<label>Add a lot: </label>
				<input
					value={state.valToAdd || ""}
					onChange={handleChange}
					type='number'
					className='p-1 m-3 bg-lime-600 border border-rose-200'
				/>
				<Button rounded>Add</Button>
			</form>
		</Panel>
	);
}

export default CounterPage;
