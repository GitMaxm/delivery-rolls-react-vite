import { useCart } from '../context/CartContext.jsx';
import ProductCard from './ProductCard.jsx';
import products from '../data/products.js';

const ProductList = () => {
	const { cart, setCart } = useCart();

	const addToCart = (product, counter) => {
		if (cart.find((item) => item.id === product.id)) {
			setCart(
				cart.map((item) =>
					item.id === product.id
						? {
								...item,
								price: item.price + product.unitPrice * counter,
								counter: item.counter + counter,
							}
						: item
				)
			);
		} else {
			setCart([
				...cart,
				{ ...product, price: product.unitPrice * counter, counter },
			]);
		}
	};

	return (
		<div className="w-full lg:w-8/12">
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				{products.map((product) => (
					<ProductCard
						key={product.id}
						product={product}
						addToCart={addToCart}
					/>
				))}
			</div>
		</div>
	);
};

export default ProductList;
