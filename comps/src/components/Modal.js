import ReactDOM from "react-dom";
import { useEffect } from "react";

function Modal({ onClose, children, actionBar }) {
	// add this property to the body of the html to prevent scrolling
	// if ModalPage has too much text, and the modal is open, user can still scroll down and bypass the modal
	// adding this on modal load prevents scrolling. We also need to make sure to remove
	// property when modal is no longer in the DOM
	useEffect(() => {
		document.body.classList.add("overflow-hidden");

		return () => {
			document.body.classList.remove("overflow-hidden");
		};
	}, []);

	// portal tells react to place Modal's HTML where we specify so we don't have issue of
	// Modal css relying on size of relative parent => background will always fill screen
	return ReactDOM.createPortal(
		<div>
			<div
				onClick={onClose}
				className='fixed inset-0 bg-gray-300 opacity-80' // fixed is position relative to veiwpoint, regardless of scrolling
				// className='absolute inset-0 bg-gray-300 opacity-80'
			/>
			{/* absolute positions the div to the top left of the closest parent w/ position other than static */}
			{/* inset-x expands elt to fill the width & height of parent w offset of x */}
			<div className='fixed inset-40 p-10 bg-white'>
				<div className='flex flex-col justify-between h-full'>
					{children}
					<div className='flex justify-end'>{actionBar}</div>
				</div>
			</div>
		</div>,
		document.querySelector(".modal-container")
	);
}

export default Modal;
