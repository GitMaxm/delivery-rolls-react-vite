import { CartProvider } from './context/CartContext.jsx';
import Header from './components/Header.jsx';
import ProductList from './components/ProductList.jsx';
import Cart from './components/Cart.jsx';

const App = () => (
	<CartProvider>
		<Header />
		<div className="container mx-auto mb-20 px-4">
			<div className="flex flex-col md:flex-row gap-8">
				<ProductList />
				<Cart />
			</div>
		</div>
	</CartProvider>
);

export default App;
