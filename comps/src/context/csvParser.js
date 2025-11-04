import fs from "fs";
import csvParser from "csv-parser";

// function parsePeople() {
const filePath = "../data/people.csv";
const stream = fs.createReadStream(filePath);

const people = [];

stream
	.pipe(csvParser())
	.on("data", (row) => {
		console.log(row);
		let person = {
			name: row.Name,
			starSign: row.StarSign,
			favColour: row.FavColor,
			courtSqOrder: row.CourtSqOrder,
		};
		people.push(person);
	})
	.on("end", () => {
		console.log("End of file");
		console.log("people array:", people);
	})
	.on("error", (error) => {
		console.log("Error occured. Error:", error.message);
	});

async function searchImages() {
	const response = await fetch(`https://jsonplaceholder.typicode.com/posts/1`, {
		method: "GET",
		// headers: {
		// 	Authorization: "Client-ID BRvtpJHnxgzit2zZ33MPJB_SEyU4B9A1Hh7tQq9t89E",
		// },
	});
	const data = await response.data;
	return data;
}

searchImages()
	.then((data) => {
		console.log(data);
	})
	.catch((error) => {
		console.log("error occured. Error:", error.message);
	})
	.finally(() => {
		console.log("finished fetching images");
	});

// }

// export { parsePeople };
