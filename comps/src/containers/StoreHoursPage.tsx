let dayMap = {
	mon: 1,
	tue: 2,
	wed: 3,
	thu: 4,
	fri: 5,
	sat: 6,
	sun: 7,
};

function translateTime(time12Hr: string, ampm: string): number[] {
	let timeArr = time12Hr.split(":");
	let hour = Number.parseInt(timeArr[0]);
	let min = Math.round(Number.parseInt(timeArr[1]) / 5) * 5;

	if (ampm === "pm" && hour < 12) {
		hour += 12;
	} else if (hour == 12) {
		// 12 am = 00:00
		hour = 0;
	}

	// we rounded up to the next hour
	if (min === 60) {
		hour++;
		min = 0;
	}

	return [hour, min];
}

function produceEncodedTokens(startTime: string, endTime: string): string[] {
	let tokens: string[] = [];

	let startArr = startTime.split(" ");
	let startDay = dayMap[startArr[0]];
	let [startHrs, startMin] = translateTime(startArr[1], startArr[2]);

	let endArr = endTime.split(" ");
	let endDay = dayMap[endArr[0]];
	let [endHrs, endMin] = translateTime(endArr[1], endArr[2]);

	let currDay = startDay;
	let currHr = startHrs;
	let currMin = startMin;

	while (
		currDay * 10000 + currHr * 100 + currMin <=
		endDay * 10000 + endHrs * 100 + endMin
	) {
		let token = currDay
			.toString()
			.concat(currHr.toLocaleString("en-US", { minimumIntegerDigits: 2 }))
			.concat(currMin.toLocaleString("en-US", { minimumIntegerDigits: 2 }));

		tokens.push(token);

		if (currMin < 55) {
			currMin += 5;
		} else {
			if (currHr === 23) {
				currDay++;
				currHr = 0;
			} else {
				currHr++;
			}
			currMin = 0;
		}
	}
	return tokens;
}

export default function StoreHoursPage() {
	// const start = "mon 10:00 am",
	// 	end = "mon 11:00 am";
	const start = "mon 10:02 am",
		end = "mon 11:59 am";
	// const start = "mon 11:50 am",
	// 	end = "tue 12:15 am";
	// const start = "mon 10:02 am",
	// 	end = "mon 11:59 pm";

	let tokens = produceEncodedTokens(start, end);

	return (
		<div>
			<h1 className='text-xl font-mono font-semibold text-green-800 mb-5'>
				Tokens produced starting from {start} to {end}:
			</h1>
			{tokens.map((token) => {
				return <p key={token}>{token}</p>;
			})}
		</div>
	);
}
