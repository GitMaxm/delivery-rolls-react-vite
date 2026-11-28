const OrderForm = () => (
	<div className="p-6 border-t">
		<h5 className="text-xl font-semibold mb-4">Оформить заказ</h5>
		<form>
			<div className="mb-4">
				<input
					type="text"
					className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#eb5a1e]"
					placeholder="Ваш номер телефона"
				/>
			</div>
			<button
				type="submit"
				className="w-full bg-[#eb5a1e] hover:bg-[#c74a17] text-white font-medium py-2 px-4 rounded transition"
			>
				Заказать
			</button>
		</form>
	</div>
);

export default OrderForm;
