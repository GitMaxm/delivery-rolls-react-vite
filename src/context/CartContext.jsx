import { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext(null);

const CartProvider = ({ children }) => {
	const [cart, setCart] = useState([]);
	const [totalPrice, setTotalPrice] = useState(0);

	useEffect(() => {
		const total = cart.reduce((sum, item) => sum + item.price, 0);
		setTotalPrice(total);
	}, [cart]);

	return (
		<CartContext.Provider value={{ cart, setCart, totalPrice }}>
			{children}
		</CartContext.Provider>
	);
};

const useCart = () => useContext(CartContext);

export { CartProvider, useCart };
