import Route from "./components/Route";
import Sidebar from "./components/Sidebar";
import AccordionPage from "./containers/AccordionPage";
import AvailableDeliveriesPage from "./containers/AvailableDeliveriesPage";
import BlankPage from "./containers/BlankPage";
import ButtonPage from "./containers/ButtonPage";
import CounterPage from "./containers/CounterPage";
import CustomerDirectoryPage from "./containers/CustomerDirectoryPage";
import DropdownPage from "./containers/DropdownPage";
import ModalPage from "./containers/ModalPage";
import NearestNeighbouringCitiesPage from "./containers/NearestNeighbouringCitiesPage";
import ShippingCostPage from "./containers/ShippingCostPage";
import StoreHoursPage from "./containers/StoreHoursPage";
import TablePage from "./containers/TablePage";
import TodoListPage from "./containers/TodoListPage";

function App() {
	return (
		<div className='container mx-auto grid grid-cols-6 gap-4 mt-4'>
			<Sidebar />
			<div className='col-span-5'>
				<Route path='/'>
					<BlankPage />
				</Route>
				<Route path='/buttons'>
					<ButtonPage />
				</Route>
				<Route path='/accordion'>
					<AccordionPage />
				</Route>
				<Route path='/dropdown'>
					<DropdownPage />
				</Route>
				<Route path='/modal'>
					<ModalPage />
				</Route>
				<Route path='/counter'>
					<CounterPage initialCount={10} />
				</Route>
				<Route path='/table'>
					<TablePage />
				</Route>
				<Route path='/availDel'>
					<AvailableDeliveriesPage />
				</Route>
				<Route path='/storeHrs'>
					<StoreHoursPage />
				</Route>
				<Route path='/customerDir'>
					<CustomerDirectoryPage />
				</Route>
				<Route path='/shippingCosts'>
					<ShippingCostPage />
				</Route>
				<Route path='/nearestNeighbouringCities'>
					<NearestNeighbouringCitiesPage />
				</Route>
				<Route path='/todo'>
					<TodoListPage />
				</Route>
			</div>
		</div>
	);
}

export default App;
