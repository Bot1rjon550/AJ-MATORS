import React, { Fragment } from "react";

function Navbar() {
	return (
		<Fragment>
			<nav className="flex items-center justify-between px-[96px] py-[23px] container mx-auto">
				<img src="/image/Shamollift white 1.png" alt="" />
				<div className="links flex items-center gap-[40px] text-white text-[20px] font-[600]">
					<a href="#">O КОМПАНИИ</a>
					<a href="#">ПРОДУКЦИЯ</a>
					<a href="#">Услуги</a>
					<button className="px-[32px] py-[16px]">Bog’lanish</button>
				</div>
			</nav>
		</Fragment>
	);
}
export default Navbar;
