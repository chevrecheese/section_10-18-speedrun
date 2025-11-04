import Panel from "../components/Panel";

// 12 soy sauce = 5*450 + 3*200 + 3*100 = 2250 + 800 + 300 = 3350
function calculateShipping(order, shipping): number {
	let total = 0;

	let country = order.country;
	let shippingCosts = shipping[country];
	let items = order.items;

	for (let item of items) {
		let product = item.product;
		let currQuant = item.quantity;
		let costs = shippingCosts.find(
			(shippingCost) => shippingCost.product === product
		).costs;
		let costTier = 0;

		while (currQuant > 0) {
			if (costs[costTier].maxQuantity === null) {
				total += currQuant * costs[costTier].cost;
				currQuant = 0;
			} else {
				let minQuant =
					costs[costTier].minQuantity === 0
						? 0
						: costs[costTier].minQuantity - 1;
				let tierQuant = costs[costTier].maxQuantity - minQuant;
				if (currQuant >= tierQuant) {
					total += tierQuant * costs[costTier].cost;
					costTier++;
					currQuant -= tierQuant;
				} else {
					total += currQuant * costs[costTier].cost;
					currQuant = 0;
				}
			}
		}
	}
	return total;
}

function ShippingCostPage() {
	const orderUS = {
		country: "US",
		items: [
			{ product: "soy sauce fish bottle", quantity: 12 },
			{ product: "lip balm pouch", quantity: 5 },
		],
	};

	const shippingMatrix = {
		US: [
			{
				product: "soy sauce fish bottle",
				costs: [
					{
						minQuantity: 0,
						maxQuantity: 5,
						cost: 450,
					},
					{
						minQuantity: 6,
						maxQuantity: 9,
						cost: 200,
					},
					{
						minQuantity: 10,
						maxQuantity: null,
						cost: 100,
					},
				],
			},
			{
				product: "lip balm pouch",
				costs: [
					{
						minQuantity: 0,
						maxQuantity: null,
						cost: 500,
					},
				],
			},
		],
		CA: [
			{
				product: "soy sauce fish bottle",
				costs: [
					{
						minQuantity: 0,
						maxQuantity: 5,
						cost: 650,
					},
					{
						minQuantity: 6,
						maxQuantity: 9,
						cost: 400,
					},
					{
						minQuantity: 10,
						maxQuantity: null,
						cost: 250,
					},
				],
			},
			{
				product: "lip balm pouch",
				costs: [
					{
						minQuantity: 0,
						maxQuantity: null,
						cost: 800,
					},
				],
			},
		],
	};

	const shippingTotal = (
		calculateShipping(orderUS, shippingMatrix) / 100
	).toLocaleString("en-US", { style: "currency", currency: "USD" });
	const renderedOrder = orderUS.items.map((item) => (
		<div key={item.product} className='flex justify-between'>
			<div>{item.product}</div>
			<div>{item.quantity}</div>
		</div>
	));

	return (
		<Panel className='ml-5 font-mono text-rose-800 !w-96'>
			<h1 className='text-xl font-semibold mb-5'>shipping receipt</h1>
			<div className='flex justify-between font-semibold mb-2'>
				<div>item</div>
				<div>qty</div>
			</div>
			{renderedOrder}
			<div className='flex justify-between mt-3'>
				<div className='font-semibold'>total</div>
				<div>{shippingTotal}</div>
			</div>
		</Panel>
	);
}

export default ShippingCostPage;
