import { createContext, useContext, useState } from 'react';

const CartContext = createContext(null);

const CartProvider = ({ children }) => {
	const [cart, setCart] = useState([]);
	const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

	return (
		<CartContext.Provider value={{ cart, setCart, totalPrice }}>
			{children}
		</CartContext.Provider>
	);
};

const useCart = () => useContext(CartContext);

export { CartProvider, useCart };
