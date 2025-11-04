import { useMemo, useState } from "react";
import {
	TiArrowUnsorted,
	TiArrowSortedUp,
	TiArrowSortedDown,
} from "react-icons/ti";

/**
 *
 * @param {Object[]} data - the data to sort
 * @param {Object[]} config - list of column configs of form {label: string, sortValue: function}
 * @returns {Object} - sorted data, onSort callback, arrow icon
 */
function useSort(data, config) {
	const [sortCol, setSortCol] = useState(null);
	const [sortOrd, setSortOrd] = useState(null);

	const icon =
		sortOrd === "ASC" ? (
			<TiArrowSortedUp />
		) : sortOrd === "DSC" ? (
			<TiArrowSortedDown />
		) : (
			<TiArrowUnsorted />
		);

	// sort only sorts string and number properties currently
	const sortedData = useMemo(() => {
		let sorted = data;
		if (sortCol && sortOrd) {
			const { sortValue } = config.find((col) => col.label === sortCol);
			const reverseOrder = sortOrd === "ASC" ? 1 : -1;

			sorted = [...data].sort((a, b) => {
				const valA = sortValue(a);
				const valB = sortValue(b);

				if (typeof valA === "string") {
					return valA.localeCompare(valB) * reverseOrder;
				} else {
					return (valA - valB) * reverseOrder;
				}
			});
		}
		return sorted;
	}, [sortCol, sortOrd, data, config]);

	const onSort = (column) => {
		if (column.label === sortCol) {
			if (sortOrd === "ASC") {
				setSortOrd("DSC");
			} else if (sortOrd === "DSC") {
				setSortOrd(null);
			} else {
				setSortOrd("ASC");
			}
		} else {
			setSortCol(column.label);
			setSortOrd("ASC");
		}
	};

	return {
		sortedData,
		onSort,
		icon,
	};
}

export default useSort;
