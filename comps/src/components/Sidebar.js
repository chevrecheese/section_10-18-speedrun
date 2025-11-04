import Link from "./Link";

function Sidebar() {
	const links = [
		{ label: "Dropdown", path: "/dropdown" },
		{ label: "Accordion", path: "/accordion" },
		{ label: "Buttons", path: "/buttons" },
		{ label: "Modal", path: "/modal" },
		{ label: "Counter", path: "/counter" },
		{ label: "Table", path: "/table" },
		{ label: "Blank", path: "/" },
		{ label: "Available Deliveries", path: "/availDel" },
		{ label: "Store Hours", path: "/storeHrs" },
		{ label: "Customer Directory", path: "/customerDir" },
		{ label: "Shipping Costs", path: "/shippingCosts" },
		{
			label: "Nearest Neighbouring Cities",
			path: "/nearestNeighbouringCities",
		},
		{ label: "Todo", path: "/todo" },
	];

	const renderedLinks = links.map((link) => {
		return (
			<Link
				key={link.label}
				to={link.path}
				className='mb-3 text-indigo-700'
				activeClassName='font-bold border-l-4 border-amber-600 pl-2'
			>
				{link.label}
			</Link>
		);
	});

	return (
		<div className='sticky top-0 overflow-y-scroll flex flex-col items-start'>
			{renderedLinks}
		</div>
	);
}

export default Sidebar;
