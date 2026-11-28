const CartItem = ({ product, setCart, cart }) => {
	const increase = () => {
		setCart(
			cart.map((item) => {
				if (item.id === product.id) {
					const counter = item.counter + 1;
					return { ...item, counter, price: item.unitPrice * counter };
				}
				return item;
			})
		);
	};

	const decrease = () => {
		setCart((items) =>
			items
				.map((item) => {
					if (item.id === product.id) {
						const counter = item.counter - 1;
						return counter <= 0
							? null
							: { ...item, counter, price: item.unitPrice * counter };
					}
					return item;
				})
				.filter((item) => item !== null)
		);
	};

	const remove = () => {
		setCart((items) => items.filter((item) => item.id !== product.id));
	};

	return (
		<div className="pb-4 border-b border-gray-200 mb-4 cart-item-in">
			<div className="flex">
				<div className="flex-shrink-0">
					<img
						src={`img/roll/${product.img}`}
						alt={product.title}
						className="w-24 h-auto"
					/>
				</div>
				<div className="ml-4">
					<h3 className="font-merriweather font-semibold">{product.title}</h3>
					<div className="text-gray-500 text-sm">
						{product.itemsInBox} шт. / {product.weight}г.
					</div>
					<div className="flex items-center mt-2 flex-wrap justify-between gap-x-2 gap-y-2">
						<div className="flex bg-[#f2ede7] rounded-lg w-24 h-7 overflow-hidden font-merriweather text-base">
							<button
								className="w-1/3 hover:bg-[#eb5a1e] hover:text-white transition"
								onClick={decrease}
							>
								-
							</button>
							<div className="w-1/3 flex items-center justify-center">
								{product.counter}
							</div>
							<button
								className="w-1/3 hover:bg-[#eb5a1e] hover:text-white transition"
								onClick={increase}
							>
								+
							</button>
						</div>
						<div className="font-semibold whitespace-nowrap">
							{product.price} ₽
						</div>
						<button
							onClick={remove}
							className="w-full sm:w-auto text-sm text-red-500 border border-red-300 px-3 py-1.5 rounded hover:bg-red-500 hover:text-white active:bg-red-500 active:text-white transition"
						>
							Убрать из корзины
						</button>
					</div>
				</div>
			</div>
		</div>
	);
};

export default CartItem;
