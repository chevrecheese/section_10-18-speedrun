import Button from "../components/Button";
import { WiTrain, WiStars } from "react-icons/wi";
import { GiBatwingEmblem } from "react-icons/gi";
import { BiGhost } from "react-icons/bi";
import { RiSkull2Fill } from "react-icons/ri";

function ButtonPage() {
	const handleClick = () => {
		console.log("clicked!");
	};

	return (
		<div>
			<div>
				<Button primary rounded onClick={handleClick}>
					Butt
					<WiTrain className='ml-2' />
				</Button>
			</div>
			<div>
				<Button warning outline onMouseLeave={handleClick}>
					Butt3
					<BiGhost className='ml-1' />
				</Button>
			</div>
			<div>
				<Button secondary className='mb-3 ml-5'>
					Butt1
					<WiStars className='ml-1' />
				</Button>
			</div>
			<div>
				<Button success rounded className='mb-10'>
					<GiBatwingEmblem />
					Butt2
				</Button>
			</div>
			<div>
				<Button danger rounded outline>
					<RiSkull2Fill />
					Butt4
				</Button>
			</div>
		</div>
	);
}

export default ButtonPage;
