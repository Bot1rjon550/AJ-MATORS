import React, { Fragment } from "react";
// import React from "react";

import "../src/index.css";
// import { React } from "react";
import Navbar from "./Navbar";
import Header from "./Header";
import Cards, { Cards2 } from "./Cards";
import Section from "./Section";
import Login from "./Login";
import Footer from "./Footer";

function Home() {
	return (
		<div>
			<Navbar />
			<Header />
			<Sec />
			<Sec2 />
			<Cards />
			<Cards2 />
			<Hawu />
			<Section />
			<Login />
			<Footer />
		</div>
	);
}

export default Home;

// sec
function Sec() {
	return (
		<div id="sec" className="sec flex items-center justify-between px-[96px] mt-[140px] container mx-auto">
			<div className="sec-img">
				<img src="/image/Rectangle 83.png" alt="" />
			</div>
			<div className="sec-text ">
				<h1 className="text-[#FFFFFFCC] font-[500] text-[18px] leading-[56px]">О КОМПАНИИ</h1>
				<div className="w-[612px] h-[283px]">
					<p className="text-white font-[500] text-[20px] leading-[30px] mt-[16px]">
						«Для нас лифт – это уникальный механизм, а не просто квадратный короб, который перемещает Вас вверх-вниз. Поездка в нашем лифте – это абсолютно неповторимый опыт для любого пассажира. В
						основе создания лифта лежат технологии высочайшего уровня, благодаря чему меняется восприятие лифтав целом». Мы компания Shamollift, предоставляющая нашим клиентам самое передовое лифтовое
						оборудование и полный спектр услуг от проектирования до технического обслуживания пассажирских, кухонных, строительных, автомобильных и грузовых лифтов, а также эскалаторов.
					</p>
				</div>
			</div>
		</div>
	);
}

// sec

// sec
function Sec2() {
	return (
		<Fragment>
			<div id="sec" className="sec flex items-center justify-between px-[96px] mt-[140px] container mx-auto">
				<div className="sec-text">
					{/* <h1 className="text-[#FFFFFFCC] font-[500] text-[18px] leading-[56px]">О КОМПАНИИ</h1> */}
					<div className="w-[612px] h-[300px]">
						<p className="text-white font-[500] text-[20px] leading-[30px] mt-[16px]">
							Компания была создана в 2008 году в Турции, с тех пор компания с каждым годом все совершенствует свою продукцию занимая достойное место на мировом рынке лифтового оборудования. Компания
							занимается производством лифтов, пассажирского, грузового типа, основанных на гидравлике и электрике. Благодаря накопленному опыту, лифты Shamollift отличаются надежностью, легкостью
							установки и удобством обслуживания. На территорию Узбекистана продукция бренда поступает уже полностью укомплектованной и готовой к установке. На территорию Узбекистана продукция бренда
							поступает уже полностью укомплектованной и готовой к установке.
						</p>
					</div>
				</div>
				<div className="sec-img">
					<img src="/image/Rectangle 83 (1).png" alt="" />
				</div>
			</div>
			<div className="text-center mt-[140px] text-[56px] font-[700] text-white">
				<h1>Наша продукция</h1>
			</div>
			;
		</Fragment>
	);
}

// sec

// Hawu
function Hawu() {
	return (
		<Fragment>
			<div id="nawu" className="w-[100%] h-[240px] mt-[140px] flex flex-col items-center justify-center">
				<div className="nawu-tx">
					<h1 className="text-[40px] font-[700] text-white">Подпишитесь на нашу рассылку</h1>
				</div>
				<div className="nawu-img flex items-center justify-center gap-[40px] mt-[32px]">
					<div className="nawu-1">
						<img src="/image/Telegram.png" alt="" />
						<h4 className="text-[#111111] font-[700] text-[18px] leading-[30px]">Telegram</h4>
					</div>
					<div className="nawu-1">
						<img src="/image/instagram.png" alt="" />
						<h4 className="text-[#111111] font-[700] text-[18px] leading-[30px]">Instagram</h4>
					</div>
					<div className="nawu-1">
						<img src="/image/Youtube.png" alt="" />
						<h4 className="text-[#111111] font-[700] text-[18px] leading-[30px]">YouTube</h4>
					</div>
					<div className="nawu-1">
						<img src="/image/facebook.png" alt="" />
						<h4 className="text-[#111111] font-[700] text-[18px] leading-[30px]">Facebook</h4>
					</div>
				</div>
			</div>

			<div className="flex justify-center">
				<h2 className="text-center mt-[140px] text-[56px] font-[700] text-white">Те кто доверял нам</h2>
			</div>
		</Fragment>
	);
}

export { Hawu };
// Hawu
