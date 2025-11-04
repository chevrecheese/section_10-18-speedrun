import { useState } from "react";
import Dropdown from "../components/Dropdown";

function DropdownPage() {
	const [selection, setSelection] = useState(null);
	const [selection2, setSelection2] = useState(null);
	const handleSelect = (option) => {
		setSelection(option);
	};
	const handleSelect2 = (option) => {
		setSelection2(option);
	};

	const options = [
		{ label: "mild", value: "mild" },
		{ label: "spicy", value: "spicy" },
		{ label: "nasty", value: "nasty" },
		{ label: "filthy", value: "filthy" },
	];

	const options2 = [
		{ label: "pearl", value: "pearl" },
		{ label: "obsidian", value: "obsidian" },
		{ label: "blood", value: "blood" },
		{ label: "pine", value: "pine" },
	];

	return (
		<div>
			<div className='flex'>
				<Dropdown
					placeholder='Select a level...'
					options={options}
					value={selection}
					onChange={handleSelect}
				/>
				<Dropdown
					placeholder='Select a sheen...'
					options={options2}
					value={selection2}
					onChange={handleSelect2}
				/>
			</div>
		</div>
	);
}

export default DropdownPage;
