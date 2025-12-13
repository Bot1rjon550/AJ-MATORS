import React, { Fragment } from "react";

function Header() {
	return (
		<Fragment>
			<header className="container mx-auto w-[100%]">
				<div className="header-text">
					<h1 className="text-white font-[700] text-[80px]">Shamollift</h1>
					<p className="text-white font-[500] text-[24px] leading-[30px] mt-[16px]">
						Мы предоставляем нашим клиентам самое <br /> современное лифтовое оборудование и полный <br /> спектр услуг от проектирования до ремонта <br /> пассажирских, кухонных, строительных, <br />
						автомобильных и грузовых лифтов, а также <br /> эскалаторов.
					</p>
					<button className="px-[32px] py-[16px] mt-[32px]">Hoziroq bog’laning</button>
				</div>
			</header>
		</Fragment>
	);
}

export default Header;
