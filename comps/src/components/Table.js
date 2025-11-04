import useSort from "../hooks/use-sort";

function Table({ data, config, keyFn }) {
	const { sortedData, onSort, icon } = useSort(data, config);

	const renderedHeaders = config.map((column) => {
		if (column.sortValue) {
			return (
				<th
					key={column.label}
					className='flex items-center'
					onClick={() => onSort(column)}
				>
					{icon}
					{column.label}
				</th>
			);
		}

		return <th key={column.label}>{column.label}</th>;
	});

	const renderedRows = sortedData.map((rowData) => {
		const renderedCells = config.map((column) => {
			return (
				<td key={column.label} className='p-3'>
					{column.render(rowData)}
				</td>
			);
		});
		return (
			<tr className='border-b' key={keyFn(rowData)}>
				{renderedCells}
			</tr>
		);
	});

	return (
		<table className='table-auto border-spacing-2'>
			<thead>
				<tr className='border-b-2'>{renderedHeaders}</tr>
			</thead>
			<tbody>{renderedRows}</tbody>
		</table>
	);
}

export default Table;
