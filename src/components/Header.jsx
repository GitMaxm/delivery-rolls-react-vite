const Header = () => (
	<header className="py-10 md:py-[50px]">
		<div className="container mx-auto text-center px-4">
			<img
				src="img/logo/logo.svg"
				width="92"
				alt="Суши и пицца"
				className="mx-auto"
			/>
			<h1 className="font-merriweather text-3xl md:text-4xl font-normal mt-4">
				Доставка роллов
			</h1>
			<p className="text-xl text-gray-600 mt-2">Оперативно и вкусно</p>
		</div>
	</header>
);

export default Header;
