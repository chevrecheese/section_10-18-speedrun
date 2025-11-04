import Accordion from "../components/Accordion";

function AccordionPage() {
	const items = [
		{
			id: "j23r2",
			label: "boom",
			content: "bap",
		},
		{
			id: "4534tgds",
			label: "frick",
			content: "frack",
		},
		{
			id: "9gfxsh4",
			label: "riff",
			content: "raff",
		},
		{
			id: "9dfg3a2",
			label: "squibble",
			content: "squabble",
		},
	];

	return (
		<div>
			<Accordion items={items} />
		</div>
	);
}

export default AccordionPage;
