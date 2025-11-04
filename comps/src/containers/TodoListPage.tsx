import { useState } from "react";
import Panel from "../components/Panel";
import {
	FiStar,
	FiDroplet,
	FiFeather,
	FiHeart,
	FiMoon,
	FiPenTool,
} from "react-icons/fi";
import TodoList from "../components/TodoList";

export enum icons {
	star,
	droplet,
	feather,
	heart,
	moon,
	penTool,
}

const iconMapper = {
	[icons.star]: FiStar,
	[icons.droplet]: FiDroplet,
	[icons.feather]: FiFeather,
	[icons.heart]: FiHeart,
	[icons.moon]: FiMoon,
	[icons.penTool]: FiPenTool,
};

export const DynamicIcon = ({ iconType, classes }) => {
	const IconComponent = iconMapper[iconType];
	return <IconComponent className={classes} />;
};

export default function TodoListPage() {
	const [iconKey, setIconKey] = useState(-1);

	const handleIconSelect = (key) => {
		setIconKey(key);
	};

	return (
		<div className='font-mono text-lime-900'>
			<Panel className='!w-160 min-h-80 bg-yellow-50'>
				{iconKey >= 0 ? (
					<TodoList iconKey={iconKey} />
				) : (
					<div>
						<h1 className='text-xl font-semibold'>choose an icon:</h1>
						<div className='flex gap-x-2'>
							{Object.keys(icons)
								.filter((key) => typeof icons[key as any] !== "number")
								.map((key) => (
									<button
										key={key}
										className='relative mt-2 outline-none '
										onClick={() => handleIconSelect(key)}
									>
										<DynamicIcon iconType={key} classes='text-3xl stroke-2' />
									</button>
								))}
						</div>
					</div>
				)}
			</Panel>
		</div>
	);
}
