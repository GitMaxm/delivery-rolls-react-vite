import { useEffect, useRef } from 'react';
import IMask from 'imask';

const OrderForm = () => {
	const phoneRef = useRef(null);

	useEffect(() => {
		if (!phoneRef.current) return;
		const mask = IMask(phoneRef.current, {
			mask: '+7 (000) 000-00-00',
			lazy: true,
			prepare: (appended, masked) => {
				if (masked.value === '' && appended.startsWith('8')) {
					return appended.slice(1);
				}
				return appended;
			},
		});
		return () => mask.destroy();
	}, []);

	return (
		<div className="p-6 border-t">
			<h2 className="text-xl font-semibold mb-4">Оформить заказ</h2>
			<form>
				<div className="mb-4">
					<input
						ref={phoneRef}
						type="tel"
						name="phone"
						className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#eb5a1e]"
						placeholder="+7 (999) 123-45-67"
						autocomplete="tel"
						required
						pattern="\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}"
						title="Формат: +7 (999) 123-45-67"
					/>
				</div>
				<button
					type="submit"
					className="w-full bg-[#eb5a1e] hover:bg-[#c74a17] active:bg-[#b84314] text-white font-medium py-2 px-4 rounded transition"
				>
					Заказать
				</button>
			</form>
		</div>
	);
};

export default OrderForm;
