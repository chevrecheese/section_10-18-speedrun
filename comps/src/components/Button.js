import className from "classnames";
import { twMerge } from "tailwind-merge";

function Button({
	children,
	primary,
	secondary,
	success,
	warning,
	danger,
	outline,
	rounded,
	...rest
}) {
	const classes = twMerge(
		className(rest.className, "px-3 py-1.5 border flex items-center", {
			// twMerge fixes the text-white override
			"border-indigo-600 bg-indigo-500 text-slate-50": primary, // for key:val, if val is truthy, key gets added to classNames string
			"border-stone-900 bg-stone-600 text-stone-50": secondary,
			"border-bg-emerald-900 bg-emerald-800 text-amber-100": success,
			"border-amber-800 bg-amber-700 text-white": warning,
			"border-rose-950 bg-rose-950 text-white": danger,
			"rounded-full": rounded,
			"bg-white": outline,
			"text-indigo-600": outline && primary,
			"text-stone-600": outline && secondary,
			"text-emerald-800": outline && success,
			"text-amber-600": outline && warning,
			"text-rose-800": outline && danger,
		})
	);

	return (
		<button {...rest} className={classes}>
			{children}
		</button>
	);
}

Button.propTypes = {
	checkVariationValue: ({ primary, secondary, success, warning, danger }) => {
		const count =
			Number(primary) +
			Number(secondary) +
			Number(success) +
			Number(warning) +
			Number(danger);
		if (count > 1)
			return new Error(
				"Only one of primary, secondary, success, warning, or danger can be applied."
			);
	},
};

export default Button;
