import { useEffect, useRef, useState } from "react";
import { GiWingedSword, GiBatwingEmblem } from "react-icons/gi";
import Panel from "./Panel";

function Dropdown({ placeholder, options, value, onChange }) {
	const [menuOpen, setMenuOpen] = useState(false);
	const divEl = useRef(); // need to use useRef to create references to THIS dropdown, in case of multiple dropdowns on page.
	// we don't want selection of dropdown 1 to also select on dropdown 2
	// as a bonus, we want dropdown 1 to be closed if dropdown 2 is clicked

	// set up an event listener on the dropdown click & remove listener when page is refreshed
	useEffect(() => {
		// check if event is user clicking inside dropdown
		const handler = (event) => {
			if (!divEl.current) return; //useRef() gives and obj back useRef().current gives the actual element on screen
			if (!divEl.current.contains(event.target)) setMenuOpen(false);
		};

		// Event listener has 3 phases: Capture, Target, Bubble
		// Capture phase: checks for event handler from root to target
		// Target phase: checks for event handler at target itself
		// Bubble phase: checks for event handler back up from target to root

		// addEventListener's third arg dictates if handler is added during Capture phase
		// ie. if we check for handler existence from top -> down parent
		// if we only check during bubble phase, the target has already re-rendered after action was performed
		// so checking will always return false
		document.addEventListener("click", handler, true);

		return () => document.removeEventListener("click", handler); // return a cleanup fn to remove the eventListener when dropdown is no longer visible
	}, []);

	const handleOptionClick = (option) => {
		onChange(option);
		setMenuOpen(false);
	};

	const handleDropdownClick = () => {
		setMenuOpen((currMenuOpen) => !currMenuOpen);
	};

	const renderedOptions = options.map((option) => {
		return (
			<div
				className='hover:bg-orange-300 hover:text-violet-900 hover:font-semibold rounded cursor-pointer p-1'
				key={option.value}
				onClick={() => handleOptionClick(option)}
			>
				{option.label}
			</div>
		);
	});

	let content = value?.label || placeholder;

	return (
		<div ref={divEl} className='w-48 relative'>
			<Panel
				className='!bg-orange-900 text-violet-50 flex justify-between items-center cursor-pointer'
				onClick={handleDropdownClick}
			>
				{content}
				{menuOpen ? <GiWingedSword className='text-lg' /> : <GiBatwingEmblem />}
			</Panel>
			{menuOpen && (
				<Panel className='!bg-orange-900 text-violet-50 absolute top-full'>
					{renderedOptions}
				</Panel>
			)}
		</div>
	);
}

export default Dropdown;
