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
		<div className="flex flex-col bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden transition duration-200 hover:shadow-lg">
			<div className="flex gap-3 p-3 md:block">
				<img
					className="w-24 h-24 object-cover rounded-lg shrink-0 md:w-64 md:h-auto md:rounded-none md:mx-auto md:my-4"
					src={`img/roll/${product.img}`}
					alt={product.title}
				/>
				<div className="flex-1 min-w-0 md:p-4 md:pb-2 md:text-center">
					<h2 className="font-merriweather text-lg font-medium line-clamp-2 md:text-xl md:h-[70px] md:flex md:items-center md:justify-center">
						{product.title}
					</h2>
					<p className="text-gray-500 text-sm md:hidden">
						{product.itemsInBox} шт. / {product.weight} г.
					</p>
					<p className="hidden text-gray-500 text-sm md:block">
						{product.itemsInBox} шт.
					</p>
					<div className="flex items-center justify-between mt-2 md:my-6 md:w-4/5 md:mx-auto">
						<div className="flex bg-[#f2ede7] rounded-lg w-28 h-9 md:h-8 overflow-hidden font-merriweather text-lg">
							<button
								onClick={decrease}
								aria-label="Убавить количество"
								className="w-1/3 hover:bg-[#eb5a1e] hover:text-white active:bg-[#c74a17] active:text-white transition"
							>
								-
							</button>
							<div className="w-1/3 flex items-center justify-center">
								{counter}
							</div>
							<button
								onClick={increase}
								aria-label="Прибавить количество"
								className="w-1/3 hover:bg-[#eb5a1e] hover:text-white active:bg-[#c74a17] active:text-white transition"
							>
								+
							</button>
						</div>
						<div className="text-right md:text-left">
							<div className="text-gray-500 text-sm hidden md:block">
								{product.weight} г.
							</div>
							<div className="text-lg md:text-xl font-semibold">
								{product.price} ₽
							</div>
						</div>
					</div>
				</div>
			</div>
			<button
				onClick={add}
				className="mt-auto border-t border-gray-100 py-2.5 text-[#eb5a1e] hover:bg-[#eb5a1e] hover:text-white active:bg-[#c74a17] active:text-white transition"
			>
				+ в корзину
			</button>
		</div>
	);
};

export default ProductCard;
