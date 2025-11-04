import { useState } from "react";
import { GiWingedSword, GiBatwingEmblem } from "react-icons/gi";

function Accordion({ items }) {
	const [expandedIdx, setExpandedIdx] = useState(-1);
	const handleClick = (nextIdx) => {
		// we use functional version of state update bc our new value depends on the old value
		setExpandedIdx((currentExpandedIdx) => {
			return currentExpandedIdx === nextIdx ? -1 : nextIdx;
		});
	};

	const renderedItems = items.map((item, idx) => {
		const isExpanded = idx === expandedIdx;

		const icon = (
			<span className='text-xl'>
				{isExpanded ? <GiWingedSword /> : <GiBatwingEmblem />}
			</span>
		);

		return (
			<div key={item.id}>
				<div
					className='flex items-center justify-between p-3 bg-rose-950 text-white border-b cursor-pointer'
					onClick={() => handleClick(idx)}
				>
					{item.label}
					{icon}
				</div>
				{isExpanded && (
					<div className='border-b p-5 text-rose-950'>{item.content}</div>
				)}
			</div>
		);
	});

	return <div className='border-x border-t rounded'>{renderedItems}</div>;
}

export default Accordion;
