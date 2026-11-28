import { useCart } from '../context/CartContext.jsx';
import CartItem from './CartItem.jsx';
import DeliveryInfo from './DeliveryInfo.jsx';
import OrderForm from './OrderForm.jsx';

const CartEmpty = () => (
	<div className="bg-gray-100 text-gray-700 p-4 rounded">Корзина пуста</div>
);

const CartList = () => {
	const { cart, setCart } = useCart();

	return (
		<div>
			{cart.map((product) => (
				<CartItem
					key={product.id}
					product={product}
					setCart={setCart}
					cart={cart}
				/>
			))}
		</div>
	);
};

const CartPanel = () => {
	const { cart, totalPrice } = useCart();

	return (
		<div className="p-6">
			<h5 className="text-xl font-semibold mb-4">Ваш заказ</h5>
			{cart.length > 0 ? (
				<div className="mt-4">
					<CartList />
					<DeliveryInfo totalPrice={totalPrice} />
				</div>
			) : (
				<CartEmpty />
			)}
		</div>
	);
};

const Cart = () => (
	<div className="w-full lg:w-4/12">
		<div className="bg-white rounded-lg shadow-md">
			<CartPanel />
			<OrderForm />
		</div>
	</div>
);

export default Cart;
