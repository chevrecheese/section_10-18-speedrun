import Panel from "../components/Panel";

function calculateManhattanDist(
	x1: number,
	y1: number,
	x2: number,
	y2: number
): number {
	return Math.abs(x1 - x2) + Math.abs(y1 - y2);
}

function findNearestCity(
	queries: string[],
	cities: string[],
	xCoords: number[],
	yCoords: number[]
): string[] {
	let nearestCities: string[] = [];
	const xIdx = xCoords.map((_, i) => i);
	const yIdx = yCoords.map((_, i) => i);

	for (let city of queries) {
		// get index, x coord & y coord of reference city
		let idx = cities.indexOf(city);
		let x = xCoords[idx];
		let y = yCoords[idx];

		let idxToConsider: Set<number> = new Set(); // set so we don't look at the same city twice if both x & y match
		// find other cities that have same x coord
		let xMatches = xIdx.filter((i) => i !== idx && xCoords[i] === x);
		if (xMatches.length > 0) idxToConsider = new Set([...xMatches]);

		// find other cities that have same y coord
		let yMatches = yIdx.filter((i) => i !== idx && yCoords[i] === y);
		if (yMatches.length > 0)
			idxToConsider = new Set([...idxToConsider, ...yMatches]);

		let nearest = { city: "NONE", dist: Number.MAX_SAFE_INTEGER };
		for (let i of idxToConsider) {
			let dist = calculateManhattanDist(x, y, xCoords[i], yCoords[i]);
			if (nearest === null || dist <= nearest.dist) {
				// if no current nearest or distance of current <= last recorded nearest
				let currCity = cities[i];
				if (dist == nearest.dist) {
					// if distance == last nearest, choose city w/ lexicographically shorter name
					nearest.city =
						nearest.city.localeCompare(currCity) < 0 ? nearest.city : currCity;
				} else {
					nearest = { city: currCity, dist };
				}
			}
		}
		nearestCities.push(nearest.city);
	}

	return nearestCities;
}

function NearestNeighbouringCitiesPage() {
	let cities = ["b1", "bb", "ab", "aa"];
	let queries = ["bb"];
	let x = [23, 23, 23, 32];
	let y = [1, 10, 19, 10];

	let res = findNearestCity(queries, cities, x, y);

	return (
		<div className='font-mono text-sky-900'>
			<Panel className='mb-3 font-semibold !w-96'>
				<h1>city list: {cities.join(", ")}</h1>
			</Panel>
			<Panel className='ml-5 !w-91'>
				{res.map((city, i) => (
					<div key={i}>
						<p>
							the closest city to <b>{queries[i]}</b> is...<b>{city}</b>
						</p>
					</div>
				))}
			</Panel>
		</div>
	);
}

export default NearestNeighbouringCitiesPage;
