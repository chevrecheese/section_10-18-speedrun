import { useState, useMemo } from "react";
import TodoItem from "./TodoItem";
import Button from "./Button";

export class listItem {
	checked: boolean;
	label: string;
	modified: Date;

	constructor(checked: boolean = false, label: string = "") {
		this.checked = checked;
		this.label = label;
		this.modified = new Date(Date.now());
	}
}

function TodoList({ iconKey }) {
	const [list, setList] = useState<listItem[]>([]);
	const sortedList = useMemo(() => {
		return list.sort((a, b) => {
			if ((a.checked && b.checked) || (!a.checked && !b.checked)) {
				return a.modified.getTime() - b.modified.getTime();
			} else if (a.checked) {
				return 1;
			} else {
				return -1;
			}
		});
	}, [list]);

	const updateList = (todo: listItem) => {
		setList((list) => [...list.filter((elt) => elt !== todo), todo]);
	};

	const handleAdd = () => {
		setList((prev) => [...prev, new listItem()]);
	};

	const renderedListItems = sortedList.map((item: listItem) => (
		<TodoItem
			iconKey={iconKey}
			key={item.label.concat(item.modified.toISOString())}
			item={item}
			onListUpdate={updateList}
		/>
	));

	return (
		<div>
			<h1 className='text-xl font-semibold'>todo list</h1>
			<div className='flex flex-col items-start'>
				<div className='ml-3'>{renderedListItems}</div>
				<Button
					rounded
					className='outline-1 font-semibold mt-2'
					onClick={handleAdd}
				>
					Add
				</Button>
			</div>
		</div>
	);
}

export default TodoList;
