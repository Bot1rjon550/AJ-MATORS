import React, { Fragment } from "react";

function Login() {
	return (
		<Fragment>
			<div id="login" className="w-[100%] h-[607px] flex items-center justify-between px-[96px] mt-[140px] container mx-auto">
				<div className="login-text">
					<div className="telefon">
						<h3 className="text-[40px] font-[700] text-white">Связаться с нами</h3>
						<form>
							<h4 className="text-[16px] font-[500] text-white">Номер телефона</h4>
							<input className="w-[612px] h-[53px] bg-white rounded-[5px] pl-[16px] mt-[8px]" type="Tel" placeholder="Номер телефона" />
						</form>
					</div>
					<div className="xabar mt-[24px]">
						<form>
							<h4 className="text-[16px] font-[500] text-white">Сообщение</h4>
							<input className="w-[612px] h-[100px] bg-white rounded-[5px] mt-[8px]" type="Сообщение" placeholder="Сообщение" />
						</form>
					</div>
					<button className="px-[32px] py-[14px] mt-[32px] ">ОСТАВИТЬ ЗАЯВКУ</button>
					<div className="malumot">
						<div className="flex items-center gap-[10px] mt-[30px]">
							<img src="/image/call.png" alt="" />
							<h4 className="text-[20px] tracking-[2px] font-[500] text-white">916047114</h4>
						</div>
						<div className="flex items-center gap-[10px] mt-[16px]">
							<img src="/image/email.png" alt="" />
							<h4 className="text-[20px] tracking-[2px] font-[500] text-white">Bot1rjonbaxthiyorovich</h4>
						</div>{" "}
						<div className="flex items-center gap-[10px] mt-[16px]">
							<img src="/image/location_on.png" alt="" />
							<h4 className="text-[20px] tracking-[2px] font-[500] text-white">
								Ташкент, Мирзо-Улугбекский район, Шахриабадский <br /> район
							</h4>
						</div>
					</div>
				</div>
				<img src="/image/Toshkent.png" alt="" />
			</div>
		</Fragment>
	);
}

export default Login;
