import { useState } from 'react';

const ProductCard = ({ product, addToCart }) => {
	const [counter, setCounter] = useState(1);

	const increase = () => setCounter((value) => value + 1);
	const decrease = () => setCounter((value) => (value > 1 ? value - 1 : 1));
	const add = () => {
		addToCart(product, counter);
		setCounter(1);
	};

	return (
		<div className="bg-white rounded-lg shadow-md overflow-hidden">
			<img
				className="w-64 h-auto mx-auto my-4"
				src={`img/roll/${product.img}`}
				alt={product.title}
			/>
			<div className="p-4 text-center">
				<h4 className="font-merriweather text-xl font-medium h-[70px] flex items-center justify-center">
					{product.title}
				</h4>
				<p className="text-gray-500 text-sm">{product.itemsInBox} шт.</p>
				<div className="flex justify-between items-center my-6 w-4/5 mx-auto">
					<div className="flex bg-[#f2ede7] rounded-lg w-28 h-8 overflow-hidden font-merriweather text-lg">
						<button
							onClick={decrease}
							className="w-1/3 hover:bg-[#eb5a1e] hover:text-white transition"
						>
							-
						</button>
						<div className="w-1/3 flex items-center justify-center">
							{counter}
						</div>
						<button
							onClick={increase}
							className="w-1/3 hover:bg-[#eb5a1e] hover:text-white transition"
						>
							+
						</button>
					</div>
					<div className="text-left">
						<div className="text-gray-500 text-sm">{product.weight} г.</div>
						<div className="text-xl font-semibold">{product.price} ₽</div>
					</div>
				</div>
				<button
					onClick={add}
					className="w-full py-2 border border-[#eb5a1e] text-[#eb5a1e] rounded hover:bg-[#eb5a1e] hover:text-white transition"
				>
					+ в корзину
				</button>
			</div>
		</div>
	);
};

export default ProductCard;
