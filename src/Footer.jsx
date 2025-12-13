import React, { Fragment } from "react";

function Footer() {
	return (
		<Fragment>
			<footer className="w-[100%] h-[216px] bg-[#FFFFFF26] mt-[100px] flex items-center justify-between px-[96px] container mx-auto">
				<div className="fot-text">
					<img src="/image/Shamollift white 1.png" alt="" />
					<div className="flex items-center gap-[40px] mt-[40px]">
						<a href="https://t.me/@insta_Bot1rjonbaxthiyorovich" target="_blank" rel="">
							<img src="/image/Telegram (1).png" alt="Telegram" />
						</a>
						<a href="https://www.instagram.com/bot1rjonbaxthiyorovich/" target="_blank" rel="">
							<img src="/image/Instagram (1).png" alt="Instagram" />
						</a>
						<a href="https://www.youtube.com/@BotirjoncikNazirov" target="_blank" rel="">
							<img src="/image/Youtube (1).png" alt="YouTube" />
						</a>
						<a href="https://www.facebook.com/profile.php?id=61581490959610" target="_blank" rel="">
							<img src="/image/case.png" alt="Case" />
						</a>
					</div>
				</div>

				<div className="fot-text2 flex items-center gap-[40px] text-white text-[20px] font-[600]">
					<a href="#">О КОМПАНИИ</a>
					<a href="#">ПРОДУКЦИЯ</a>
					<a href="#">Услуги</a>
				</div>
			</footer>
		</Fragment>
	);
}

export default Footer;
