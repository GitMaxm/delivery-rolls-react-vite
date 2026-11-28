const DeliveryInfo = ({ totalPrice }) => {
	const delivery = totalPrice < 700 ? 300 : 0;
	const total = totalPrice + delivery;

	return (
		<div className="mt-6">
			<div className="flex justify-between items-center mb-2">
				<span className="text-lg font-medium">Доставка:</span>
				<span
					className={`text-gray-700 text-right ${delivery === 0 ? 'free' : ''}`}
				>
					{delivery === 0 ? 'Бесплатно' : `${delivery} ₽`}
					{delivery > 0 && (
						<div className="text-xs text-gray-500">
							Осталось {700 - totalPrice} ₽ до бесплатной доставки
						</div>
					)}
				</span>
			</div>
			<div className="flex justify-between items-center">
				<span className="text-lg font-medium">Итого:</span>
				<span className="flex items-center">
					<span id="cartTotalPrice" className="text-[#eb5a1e]">
						{total}
					</span>
					<span className="text-[#eb5a1e] ml-1">₽</span>
				</span>
			</div>
		</div>
	);
};

export default DeliveryInfo;
