import { useState } from "react";
import Modal from "../components/Modal";
import Button from "../components/Button";

function ModalPage() {
	const [showModal, setShowModal] = useState(false);

	const handleClick = () => {
		setShowModal(true);
	};

	const handleClose = () => {
		setShowModal(false);
	};

	const buttonClasses =
		"bg-indigo-900 text-violet-100 border-violet-100 !border-3";

	const actionBar = (
		<div>
			<Button className={buttonClasses} onClick={handleClose}>
				Acknowledged
			</Button>
		</div>
	);

	const modal = (
		<Modal onClose={handleClose} actionBar={actionBar}>
			<p className='text-violet-900'>Read this to accept your doom</p>
		</Modal>
	);

	return (
		<div>
			<Button className={buttonClasses} rounded onClick={handleClick}>
				Open Modal
			</Button>
			{showModal && modal}
		</div>
	);
}

export default ModalPage;
