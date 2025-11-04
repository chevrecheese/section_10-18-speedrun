import Table from "../components/Table";

function TablePage() {
	const scents = [
		{
			name: "MYRRHE 55 ",
			color: "bg-amber-500",
			notes: "incense, licorice, jasmine, patchouli, ambergris, musk, myrrh",
			score: 4,
		},
		{
			name: "GAIAC 10",
			color: "bg-yellow-900",
			notes: "musk, gaiac, cedar, olibanum",
			score: 5,
		},
		{
			name: "OSMANTHUS 19",
			color: "bg-orange-300",
			notes: "frankincense, lavender, osmanthus",
			score: 4,
		},
		{
			name: "BIGARADE 18",
			color: "bg-yellow-400",
			notes: "bergamot, neroli, bigarade, lily, musk, cedar, ambergris",
			score: 2,
		},
		{
			name: "BERGAMOTE 22",
			color: "bg-yellow-300",
			notes:
				"bergamot, vetiver, grapefruit, orange blossom, petitgrain, amber, musk",
			score: 3,
		},
	];

	const scentTableConfig = [
		{
			label: "name",
			render: (scent) => scent.name,
			sortValue: (scent) => scent.name,
		},
		{
			label: "color",
			render: (scent) => (
				<div className={`p-3 m-2 opacity-35 ${scent.color}`} />
			),
		},
		{ label: "notes", render: (scent) => scent.notes },
		{
			label: "score",
			render: (scent) => scent.score,
			sortValue: (scent) => scent.score,
		},
	];

	const keyFn = (scent) => {
		return scent.name;
	};

	return (
		<div className='font-mono'>
			<h2 className='mb-3 text-lg font-semibold'>
				Shev&apos;s LE LABO Scent Rating
			</h2>
			<Table data={scents} config={scentTableConfig} keyFn={keyFn} />
		</div>
	);
}

export default TablePage;
