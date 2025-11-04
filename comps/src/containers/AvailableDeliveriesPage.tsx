class Delivery {
	id: string;
	pickupTime: Date;
	storeId: string;
	allowedVehicles: string[];
}

class Dasher {
	id: string;
	tier: string;
	vehicle: string;
}

class StorePreference {
	id: string;
	storeId: string;
	dasherId: string;
}

function getAvailableDeliveries(
	dasher: Dasher,
	deliveries: Delivery[],
	currentTime: Date,
	storePreferences: StorePreference[]
): Delivery[] {
	const currHour = currentTime.getHours();
	let availDeliveries: Delivery[] = [];

	// filter out deliveries 2+ days ahead:
	let filteredDeliveries = deliveries.filter((delivery) => {
		return delivery.pickupTime.getDate() <= currentTime.getDate() + 2;
	});

	// filter out deliveries that don't allow dasher's vehicle type
	filteredDeliveries = filteredDeliveries.filter((delivery) => {
		return delivery.allowedVehicles.includes(dasher.vehicle);
	});

	// add next day deliveries for dasher on a bike at 16:00
	if (currHour >= 16 && currHour < 19 && dasher.vehicle === "bicycle") {
		availDeliveries = filteredDeliveries.filter((delivery) => {
			return delivery.pickupTime.getDate() > currentTime.getDate();
		});
	}

	// check if current time is >= 17:00 for prefered dasher logic
	if (currHour >= 17 && currHour < 19) {
		let filteredStores = storePreferences
			.filter((preference) => {
				return preference.dasherId === dasher.id;
			})
			.map((preference) => {
				return preference.storeId;
			});

		if (filteredStores.length > 0) {
			availDeliveries = availDeliveries.concat(
				filteredDeliveries.filter((delivery) => {
					return (
						filteredStores.includes(delivery.storeId) &&
						delivery.pickupTime.getDate() > currentTime.getDate()
					);
				})
			);
		}
	}

	// check if current time is between 18:00 and 19:00 for next day deliveries
	if (currHour >= 18 && currHour < 19) {
		// check if Dasher is high tier
		if (dasher.tier === "high") {
			availDeliveries = availDeliveries.concat(
				filteredDeliveries.filter((delivery) => {
					return delivery.pickupTime.getDate() > currentTime.getDate();
				})
			);
		}
	} else if (currHour >= 19) {
		availDeliveries = availDeliveries.concat(
			filteredDeliveries.filter((delivery) => {
				return delivery.pickupTime.getDate() > currentTime.getDate();
			})
		);
	} else {
		// return today's deliveries if currentTime < 18:00
		availDeliveries = availDeliveries.concat(
			filteredDeliveries.filter((delivery) => {
				return delivery.pickupTime.getDate() === currentTime.getDate();
			})
		);
	}
	return availDeliveries;
}

function AvailableDeliveriesPage() {
	const deliveries = [
		{
			id: "one",
			pickupTime: new Date("2021-01-15T10:00"),
			storeId: "store_1",
			allowedVehicles: ["bicycle", "car"],
		},
		{
			id: "two",
			pickupTime: new Date("2021-01-15T11:00"),
			storeId: "store_2",
			allowedVehicles: ["car"],
		},
		{
			id: "three",
			pickupTime: new Date("2021-01-16T06:00"),
			storeId: "store_1",
			allowedVehicles: ["bicycle"],
		},
	];
	const dasher = { id: "dasher_1", tier: "low", vehicle: "bicycle" };
	const preferences = [
		{ id: "one", storeId: "store_1", dasherId: "dasher_1" },
		{ id: "two", storeId: "store_2", dasherId: "dasher_2" },
	];

	const result = getAvailableDeliveries(
		dasher,
		deliveries,
		new Date("2021-01-15T16:00"),
		preferences
	);

	return (
		<div>
			<h1 className='text-xl font-mono font-semibold text-indigo-500 mb-5'>
				Deliveries
			</h1>
			{result.map((delivery) => {
				return (
					<div key={delivery.id} className='mb-1'>
						id: {delivery.id}, pickup: {delivery.pickupTime.toLocaleString()},
						store id: {delivery.storeId} vehicles:{" "}
						{delivery.allowedVehicles.join(", ")}
					</div>
				);
			})}
		</div>
	);
}

export default AvailableDeliveriesPage;
