import { useEffect, useMemo, useState } from "react";
import { customers as data } from "../data/customers";
import Button from "../components/Button";
import Panel from "../components/Panel";
import { GiWingedSword } from "react-icons/gi";

function CustomerDirectoryPage() {
	const [sortAsc, setSortAsc] = useState(true);
	const [filter, setFilter] = useState("");

	// const [customers, setCustomers] = useState(() => {
	// 	return data.sort((cust1, cust2) => {
	// 		let lastNameComp = cust1.lastName
	// 			.toLocaleLowerCase()
	// 			.localeCompare(cust2.lastName);

	// 		if (lastNameComp === 0) {
	// 			return cust1.firstName
	// 				.toLocaleLowerCase()
	// 				.localeCompare(cust2.firstName);
	// 		} else {
	// 			return lastNameComp;
	// 		}
	// 	});
	// });

	const customers = useMemo(() => filterAndSortCustomers(), [sortAsc, filter]);

	function filterAndSortCustomers() {
		let cust = data;
		if (filter !== "") {
			cust = data.filter((customer) =>
				customer.firstName
					.concat(customer.lastName)
					.toLocaleLowerCase()
					.includes(filter)
			);
			console.log("filtered data");
		}

		let alphaOrderedCustomers = cust.sort((cust1, cust2) => {
			let lastNameComp = cust1.lastName
				.toLocaleLowerCase()
				.localeCompare(cust2.lastName);

			if (lastNameComp === 0) {
				return cust1.firstName
					.toLocaleLowerCase()
					.localeCompare(cust2.firstName);
			} else {
				return lastNameComp;
			}
		});

		if (sortAsc) {
			return alphaOrderedCustomers;
		} else {
			return alphaOrderedCustomers.reverse();
		}
	}

	// useEffect(() => {
	// 	let alphaOrderedCustomers = customers.sort((cust1, cust2) => {
	// 		let lastNameComp = cust1.lastName
	// 			.toLocaleLowerCase()
	// 			.localeCompare(cust2.lastName);

	// 		if (lastNameComp === 0) {
	// 			return cust1.firstName
	// 				.toLocaleLowerCase()
	// 				.localeCompare(cust2.firstName);
	// 		} else {
	// 			return lastNameComp;
	// 		}
	// 	});

	// 	if (sortAsc) {
	// 		setCustomers(alphaOrderedCustomers);
	// 	} else {
	// 		setCustomers(alphaOrderedCustomers.reverse());
	// 	}
	// }, [sortAsc]);

	let renderedCustomers = customers.map((customer) => (
		<div key={customer.id}>
			{" "}
			{customer.firstName} {customer.lastName}{" "}
		</div>
	));

	const handleSort = () => {
		setSortAsc((order) => !order);
	};

	const handleSearch = (event) => {
		const searchTerm = event.target.value.toLocaleLowerCase();
		setFilter(searchTerm);

		// let filteredCustomers = data.filter((customer) =>
		// 	customer.firstName
		// 		.concat(customer.lastName)
		// 		.toLocaleLowerCase()
		// 		.includes(searchTerm)
		// );

		// setCustomers(filteredCustomers);
	};

	const icon = (
		<span className='text-xl ml-2'>
			{sortAsc ? <GiWingedSword /> : <GiWingedSword className='rotate-180' />}
		</span>
	);

	return (
		<>
			<div></div>
			<ol style={{ textAlign: "left" }}>
				<b>Customer list component</b>
				<li>Using a list of customers (found at src/data/customers.ts):</li>
				<li>
					Display the customers, with each row item containing their first and
					last name
				</li>
				<li>
					Customers should show in the list in alphabetical order top-to-bottom
					based on first and last name (i.e. A-Z)
				</li>
				<li>Add a button to change ascending vs. descending order</li>
				<li>
					Add a text entry field that filters the customer list based on name
				</li>
			</ol>

			<div className='my-5 mr-5 flex flex-row items-center gap-x-5'>
				<Button
					rounded
					className='bg-emerald-700 outline-emerald-950 text-stone-100'
					onClick={handleSort}
				>
					Sort
					{icon}
				</Button>
				<input
					className='outline rounded outline-emerald-950 placeholder:text-emerald-700 text-emerald-800'
					onChange={handleSearch}
					placeholder=' Search for...'
				/>
			</div>
			<Panel className='font-mono text-emerald-800 !w-70'>
				{renderedCustomers}
			</Panel>
		</>
	);
}

export default CustomerDirectoryPage;
