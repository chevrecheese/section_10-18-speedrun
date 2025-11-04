import { useState } from "react";
import className from "classnames";
import { DynamicIcon } from "../containers/TodoListPage";
import { listItem } from "./TodoList";

function TodoItem({ iconKey, item, onListUpdate }) {
	const [input, setInput] = useState("");
	const [editing, setEditing] = useState(false);

	const handleType = (event, todo: listItem) => {
		const text = event.target.value;
		setInput(text);
		setEditing(true);
		if (event.key === "Enter" || event.key === "Tab") {
			todo.label = input;
			todo.modified = new Date(Date.now());
			setInput("");
			onListUpdate(todo);
			setEditing(false);
		}
	};

	const handleFocusOut = (todo: listItem) => {
		todo.label = input;
		todo.modified = new Date(Date.now());
		setInput("");
		onListUpdate(todo);
		setEditing(false);
	};

	const handleCheck = (todo: listItem) => {
		todo.checked = !todo.checked;
		todo.modified = new Date(Date.now());
		onListUpdate(todo);
	};

	const inputClasses = className("ml-1", {
		"line-through": item.checked,
	});

	const iconClasses = className("inline-block", {
		"fill-inherit": item.checked,
	});

	return (
		<div className='my-1'>
			<label>
				<input
					className='hidden'
					type='checkbox'
					checked={item.checked}
					onChange={() => handleCheck(item)}
				/>
				<DynamicIcon iconType={iconKey} classes={iconClasses} />
			</label>
			<input
				className={inputClasses}
				onChange={(e) => handleType(e, item)}
				onBlur={() => handleFocusOut(item)}
				value={editing ? undefined : item.label}
				disabled={item.checked}
			/>
		</div>
	);
}

export default TodoItem;
