const formatPrice = (value) => value.toLocaleString('ru-RU');

const FREE_DELIVERY_FROM = 700;

const DeliveryInfo = ({ totalPrice }) => {
	const delivery = totalPrice < FREE_DELIVERY_FROM ? 300 : 0;
	const total = totalPrice + delivery;
	const progress = Math.min(100, (totalPrice / FREE_DELIVERY_FROM) * 100);

	return (
		<div className="mt-6">
			<div className="flex justify-between items-center mb-2">
				<span className="text-lg font-medium">Доставка:</span>
				<div
					className={`text-gray-700 text-right ${delivery === 0 ? 'free' : ''}`}
				>
					{delivery === 0 ? 'Бесплатно' : `${delivery} ₽`}
					{delivery > 0 && (
						<div className="text-xs text-gray-500">
							Осталось {700 - totalPrice} ₽ до бесплатной доставки
						</div>
					)}
				</div>
			</div>
			<div
				className="h-1.5 rounded-full overflow-hidden bg-gray-100 mb-4"
				role="progressbar"
				aria-label="Прогресс до бесплатной доставки"
				aria-valuemin={0}
				aria-valuemax={100}
				aria-valuenow={Math.round(progress)}
			>
				<div
					className={`h-full rounded-full transition-all duration-500 ${
						delivery === 0 ? 'bg-[#0ea107]' : 'bg-[#eb5a1e]'
					}`}
					style={{ width: `${delivery === 0 ? 100 : progress}%` }}
				/>
			</div>
			<div className="flex justify-between items-center">
				<span className="text-lg font-medium">Итого:</span>
				<div className="flex items-center">
					<span id="cartTotalPrice" className="text-[#eb5a1e]">
						{formatPrice(total)}
					</span>
					<span className="text-[#eb5a1e] ml-1">₽</span>
				</div>
			</div>
		</div>
	);
};

export default DeliveryInfo;
