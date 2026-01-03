import React, { useState, useEffect, Fragment, useRef } from "react";
import { useNavigate } from "react-router-dom";
import IMask from "imask";

import "./index.css";

// container

function Conatiner() {
	const navigate = useNavigate();

	const handClick2 = () => {
		navigate("/Cars");
	};

	const handClick3 = () => {
		navigate("./Detail");
	};

	const handClick4 = () => {
		navigate("./About2");
	};

	const handClick5 = () => {
		navigate("./Gallery2");
	};
	return (
		<Fragment>
			<div id="container">
				<nav className="flex items-center justify-between px-[200px] py-[31px]">
					<>
						<h1 className="text-[#FFFFFF] text-[30px] font-[700] font-[Bebas Neue]">AJ MOTORS GROUP</h1>
					</>
					<div className="links">
						<a href="#">Home </a>
						<a className="cursor-pointer" onClick={handClick2} href="#">
							Cars
						</a>
						<a className="cursor-pointer" onClick={handClick4} href="#">
							About Us
						</a>
						<a className="cursor-pointer" onClick={handClick3} href="#">
							Detail
						</a>
						{/* <a href="#">Contact</a> */}
						<a onClick={handClick5} href="#">
							Gallery
						</a>
						<button className="px-[26px] py-[10px] bg-[#1400FF] text-[#FFFFFF] rounded-[46px] text-[15px] font-[500]">Contact us</button>
					</div>
				</nav>

				<header>
					<div className="hea-text">
						<h1 className="text-[60px] font-[700] text-white font-[Goldman] mt-[200px]">
							FIND YOUR <br /> PERFECT CAR
						</h1>
					</div>
					<div className="hea-img ml-[100px] mt-[-350px]">
						<img className="ml-[-70px]" src="/image/lamboo.png" alt="" />
					</div>
				</header>
			</div>
		</Fragment>
	);
}
// container
// Image
function Image() {
	return (
		<Fragment>
			<div id="image" className="flex items-center justify-between py-[70px] gap-[15px]">
				<div className="overflow-hidden w-full">
					<div className="flex items-center gap-[40px] animate-slide">
						<img src="/image/ford.png" alt="" />
						<img src="/image/Fiat.png" alt="" />
						<img src="/image/porche.png" alt="" />
						<img src="/image/bmww.png" alt="" />
						<img src="/image/tesla.png" alt="" />
						<img src="/image/lambo.png" alt="" />
						<img src="/image/ferrari.png" alt="" />
						<img src="/image/mers.png" alt="" />
						<img src="/image/peugeot.png" alt="" />
						<img src="/image/ford.png" alt="" />
						<img src="/image/Fiat.png" alt="" />
						<img src="/image/porche.png" alt="" />
						<img src="/image/bmww.png" alt="" />
						<img src="/image/tesla.png" alt="" />
						<img src="/image/lambo.png" alt="" />
						<img src="/image/ferrari.png" alt="" />
						<img src="/image/mers.png" alt="" />
						<img src="/image/peugeot.png" alt="" /> <img src="/image/ford.png" alt="" />
						<img src="/image/Fiat.png" alt="" />
						<img src="/image/porche.png" alt="" />
						<img src="/image/bmww.png" alt="" />
						<img src="/image/tesla.png" alt="" />
						<img src="/image/lambo.png" alt="" />
						<img src="/image/ferrari.png" alt="" />
						<img src="/image/mers.png" alt="" />
						<img src="/image/peugeot.png" alt="" />
						<img src="/image/ford.png" alt="" />
						<img src="/image/Fiat.png" alt="" />
						<img src="/image/porche.png" alt="" />
						<img src="/image/bmww.png" alt="" />
						<img src="/image/tesla.png" alt="" />
						<img src="/image/lambo.png" alt="" />
						<img src="/image/ferrari.png" alt="" />
						<img src="/image/mers.png" alt="" />
						<img src="/image/peugeot.png" alt="" />
					</div>
				</div>
			</div>
			<div className="flex items-center justify-between px-[200px] mt-[112px]">
				<h3 className="text-[40px] font-[400] text-[#FFFFFF] font-[Goldman]">Explore All Vehicles</h3>
				<h5 className="text-[15px] font-[500] text-[#FFFFFF] font-[DM Sans]">View All</h5>
			</div>
		</Fragment>
	);
}
// Image

// Cards
function Cards() {
	return (
		<Fragment>
			<div id="cards" className="grid grid-cols-4 gap-[30px] mt-[50px] px-[100px]">
				<div className="card-1 w-[330px] h-[440px] rounded-[16px] border-[1px] border-[#FFFFFF] bg-[#000312]">
					<img className="rounded-[16px]" src="/image/bentli.png" alt="" />
					<div className="px-[31px] py-[16px]">
						<h3 className="text-[18px] font-[500] text-[#FFFFFF] font-[DM Sans] mt-[17px]">Ford Transit – 2021</h3>
						<p className="text-[14px] font-[400] text-[#FFFFFF] font-[DM Sans] mt-[7px]">4.0 D5 PowerPulse Momentum 5dr AW…</p>
						<div className="flex items-center justify-between mt-[20px]">
							<div>
								<img className="ml-[15px]" src="/image/Icon.png" alt="" />
								<h5 className="text-[14px] font-[400] text-white mt-[10px]">2500 Miles</h5>
							</div>
							<div>
								<img className="ml-[15px]" src="/image/disel.png" alt="" />
								<h5 className="text-[14px] font-[400] text-white mt-[10px]">Diesel</h5>
							</div>
							<div>
								<img className="ml-[15px]" src="/image/karob.svg" alt="" />
								<h5 className="text-[14px] font-[400] text-white mt-[10px]">Manual</h5>
							</div>
						</div>
						<div className="flex items-center justify-between mt-[20px]">
							<h3 className="text-[20px] font-[700] text-[#FFFFFF] font-[DM Sans]">$22,000</h3>
							<h5 className="text-[15px] font-[500] text-[#FFFFFF] font-[DM Sans] mt-[10px]">View Details</h5>
						</div>
					</div>
				</div>

				<div className="card-2 w-[330px] h-[440px] rounded-[16px] border-[1px] border-[#FFFFFF] bg-[#000312]">
					<img className="rounded-[16px]" src="/image/car2.png" alt="" />
					<div className="px-[31px] py-[16px]">
						<h3 className="text-[18px] font-[500] text-[#FFFFFF] font-[DM Sans] mt-[17px]">New GLC – 2023</h3>
						<p className="text-[14px] font-[400] text-[#FFFFFF] font-[DM Sans] mt-[7px]">4.0 D5 PowerPulse Momentum 5dr AW…</p>
						<div className="flex items-center justify-between mt-[20px]">
							<div>
								<img className="ml-[15px]" src="/image/Icon.png" alt="" />
								<h5 className="text-[14px] font-[400] text-white mt-[10px]">50 Miles</h5>
							</div>
							<div>
								<img className="ml-[15px]" src="/image/disel.png" alt="" />
								<h5 className="text-[14px] font-[400] text-white mt-[10px]">Petrol</h5>
							</div>
							<div>
								<img className="ml-[15px]" src="/image/karob.svg" alt="" />
								<h5 className="text-[14px] font-[400] text-white mt-[10px]">Automatic</h5>
							</div>
						</div>
						<div className="flex items-center justify-between mt-[20px]">
							<h3 className="text-[20px] font-[700] text-[#FFFFFF] font-[DM Sans]">$95,000</h3>
							<h5 className="text-[15px] font-[500] text-[#FFFFFF] font-[DM Sans] mt-[10px]">View Details</h5>
						</div>
					</div>
				</div>

				<div className="card-3 w-[330px] h-[440px] rounded-[16px] border-[1px] border-[#FFFFFF] bg-[#000312]">
					<img className="rounded-[16px]" src="/image/car3.png" alt="" />
					<div className="px-[31px] py-[16px]">
						<h3 className="text-[18px] font-[500] text-[#FFFFFF] font-[DM Sans] mt-[17px]">Audi A6 3.5 – New</h3>
						<p className="text-[14px] font-[400] text-[#FFFFFF] font-[DM Sans] mt-[7px]">3.5 D5 PowerPulse Momentum 5dr AW…</p>
						<div className="flex items-center justify-between mt-[20px]">
							<div>
								<img className="ml-[15px]" src="/image/Icon.png" alt="" />
								<h5 className="text-[14px] font-[400] text-white mt-[10px]">100 Miles</h5>
							</div>
							<div>
								<img className="ml-[15px]" src="/image/disel.png" alt="" />
								<h5 className="text-[14px] font-[400] text-white mt-[10px]">Petrol</h5>
							</div>
							<div>
								<img className="ml-[15px]" src="/image/karob.svg" alt="" />
								<h5 className="text-[14px] font-[400] text-white mt-[10px]">Automatic</h5>
							</div>
						</div>
						<div className="flex items-center justify-between mt-[20px]">
							<h3 className="text-[20px] font-[700] text-[#FFFFFF] font-[DM Sans]">$58,000</h3>
							<h5 className="text-[15px] font-[500] text-[#FFFFFF] font-[DM Sans] mt-[10px]">View Details</h5>
						</div>
					</div>
				</div>
				<div className="card-4 w-[330px] h-[440px] rounded-[16px] border-[1px] border-[#FFFFFF] bg-[#000312]">
					<img className="rounded-[16px]" src="/image/car4.png" alt="" />
					<div className="px-[31px] py-[16px]">
						<h3 className="text-[18px] font-[500] text-[#FFFFFF] font-[DM Sans] mt-[17px]">Corolla Altis – 2023</h3>
						<p className="text-[14px] font-[400] text-[#FFFFFF] font-[DM Sans] mt-[7px]">3.5 D5 PowerPulse Momentum 5dr AW…</p>
						<div className="flex items-center justify-between mt-[20px]">
							<div>
								<img className="ml-[15px]" src="/image/Icon.png" alt="" />
								<h5 className="text-[14px] font-[400] text-white mt-[10px]">15000 Miles</h5>
							</div>
							<div>
								<img className="ml-[15px]" src="/image/disel.png" alt="" />
								<h5 className="text-[14px] font-[400] text-white mt-[10px]">Petrol</h5>
							</div>
							<div>
								<img className="ml-[15px]" src="/image/karob.svg" alt="" />
								<h5 className="text-[14px] font-[400] text-white mt-[10px]">CVT</h5>
							</div>
						</div>
						<div className="flex items-center justify-between mt-[20px]">
							<h3 className="text-[20px] font-[700] text-[#FFFFFF] font-[DM Sans]">$,000</h3>
							<h5 className="text-[15px] font-[500] text-[#FFFFFF] font-[DM Sans] mt-[10px]">View Details</h5>
						</div>
					</div>
				</div>
				<div className="card-5 w-[330px] h-[440px] rounded-[16px] border-[1px] border-[#FFFFFF] bg-[#000312]">
					<img className="rounded-[16px]" src="/image/car5.png" alt="" />
					<div className="px-[31px] py-[16px]">
						<h3 className="text-[18px] font-[500] text-[#FFFFFF] font-[DM Sans] mt-[17px]">Audi A6 3.5 – New</h3>
						<p className="text-[14px] font-[400] text-[#FFFFFF] font-[DM Sans] mt-[7px]">4.0 D5 PowerPulse Momentum 5dr AW…</p>
						<div className="flex items-center justify-between mt-[20px]">
							<div>
								<img className="ml-[15px]" src="/image/Icon.png" alt="" />
								<h5 className="text-[14px] font-[400] text-white mt-[10px]">100 Miles</h5>
							</div>
							<div>
								<img className="ml-[15px]" src="/image/disel.png" alt="" />
								<h5 className="text-[14px] font-[400] text-white mt-[10px]">Diesel</h5>
							</div>
							<div>
								<img className="ml-[15px]" src="/image/karob.svg" alt="" />
								<h5 className="text-[14px] font-[400] text-white mt-[10px]">Manual</h5>
							</div>
						</div>
						<div className="flex items-center justify-between mt-[20px]">
							<h3 className="text-[20px] font-[700] text-[#FFFFFF] font-[DM Sans]">$58,000</h3>
							<h5 className="text-[15px] font-[500] text-[#FFFFFF] font-[DM Sans] mt-[10px]">View Details</h5>
						</div>
					</div>
				</div>
				<div className="card-6 w-[330px] h-[440px] rounded-[16px] border-[1px] border-[#FFFFFF] bg-[#000312]">
					<img className="rounded-[16px]" src="/image/car6.png" alt="" />
					<div className="px-[31px] py-[16px]">
						<h3 className="text-[18px] font-[500] text-[#FFFFFF] font-[DM Sans] mt-[17px]">Ford Transit – 2021</h3>
						<p className="text-[14px] font-[400] text-[#FFFFFF] font-[DM Sans] mt-[7px]">4.0 D5 PowerPulse Momentum 5dr AW…</p>
						<div className="flex items-center justify-between mt-[20px]">
							<div>
								<img className="ml-[15px]" src="/image/Icon.png" alt="" />
								<h5 className="text-[14px] font-[400] text-white mt-[10px]">2500 Miles</h5>
							</div>
							<div>
								<img className="ml-[15px]" src="/image/disel.png" alt="" />
								<h5 className="text-[14px] font-[400] text-white mt-[10px]">Diesel</h5>
							</div>
							<div>
								<img className="ml-[15px]" src="/image/karob.svg" alt="" />
								<h5 className="text-[14px] font-[400] text-white mt-[10px]">Manual</h5>
							</div>
						</div>
						<div className="flex items-center justify-between mt-[20px]">
							<h3 className="text-[20px] font-[700] text-[#FFFFFF] font-[DM Sans]">$22,000</h3>
							<h5 className="text-[15px] font-[500] text-[#FFFFFF] font-[DM Sans] mt-[10px]">View Details</h5>
						</div>
					</div>
				</div>
				<div className="card-7 w-[330px] h-[440px] rounded-[16px] border-[1px] border-[#FFFFFF] bg-[#000312]">
					<img className="rounded-[16px]" src="/image/car7.png" alt="" />
					<div className="px-[31px] py-[16px]">
						<h3 className="text-[18px] font-[500] text-[#FFFFFF] font-[DM Sans] mt-[17px]">Corolla Altis – 2023</h3>
						<p className="text-[14px] font-[400] text-[#FFFFFF] font-[DM Sans] mt-[7px]">4.0 D5 PowerPulse Momentum 5dr AW…</p>
						<div className="flex items-center justify-between mt-[20px]">
							<div>
								<img className="ml-[15px]" src="/image/Icon.png" alt="" />
								<h5 className="text-[14px] font-[400] text-white mt-[10px]">2500 Miles</h5>
							</div>
							<div>
								<img className="ml-[15px]" src="/image/disel.png" alt="" />
								<h5 className="text-[14px] font-[400] text-white mt-[10px]">Diesel</h5>
							</div>
							<div>
								<img className="ml-[15px]" src="/image/karob.svg" alt="" />
								<h5 className="text-[14px] font-[400] text-white mt-[10px]">SVT</h5>
							</div>
						</div>
						<div className="flex items-center justify-between mt-[20px]">
							<h3 className="text-[20px] font-[700] text-[#FFFFFF] font-[DM Sans]">$45,000</h3>
							<h5 className="text-[15px] font-[500] text-[#FFFFFF] font-[DM Sans] mt-[10px]">View Details</h5>
						</div>
					</div>
				</div>
				<div className="card-8 w-[330px] h-[440px] rounded-[16px] border-[1px] border-[#FFFFFF] bg-[#000312]">
					<img className="rounded-[16px]" src="/image/car2.png" alt="" />
					<div className="px-[31px] py-[16px]">
						<h3 className="text-[18px] font-[500] text-[#FFFFFF] font-[DM Sans] mt-[17px]">New GLC – 2023</h3>
						<p className="text-[14px] font-[400] text-[#FFFFFF] font-[DM Sans] mt-[7px]">4.0 D5 PowerPulse Momentum 5dr AW…</p>
						<div className="flex items-center justify-between mt-[20px]">
							<div>
								<img className="ml-[15px]" src="/image/Icon.png" alt="" />
								<h5 className="text-[14px] font-[400] text-white mt-[10px]">2500 Miles</h5>
							</div>
							<div>
								<img className="ml-[15px]" src="/image/disel.png" alt="" />
								<h5 className="text-[14px] font-[400] text-white mt-[10px]">Diesel</h5>
							</div>
							<div>
								<img className="ml-[15px]" src="/image/karob.svg" alt="" />
								<h5 className="text-[14px] font-[400] text-white mt-[10px]">Manual</h5>
							</div>
						</div>
						<div className="flex items-center justify-between mt-[20px]">
							<h3 className="text-[20px] font-[700] text-[#FFFFFF] font-[DM Sans]">$95,000</h3>
							<h5 className="text-[15px] font-[500] text-[#FFFFFF] font-[DM Sans] mt-[10px]">View Details</h5>
						</div>
					</div>
				</div>
			</div>
		</Fragment>
	);
}

// Cards
function Btn() {
	return (
		<Fragment>
			<div className="flex items-center justify-center mt-[70px]">
				<button className="w-[1350px] h-[105px] border-[1px] border-white text-[#FFFFFF] rounded-[10px] text-[26px] font-[400]">View More</button>
			</div>
		</Fragment>
	);
}

// Cars

// Ras
function Ras() {
	return (
		<Fragment>
			<div id="ras" className="flex items-center justify-between gap-[12px] px-[130px] mt-[100px]">
				<>
					<img className="w-[300px] h-[400px]" src="/image/rasm1.png" alt="" />
				</>
				<>
					<img className="w-[300px] h-[400px]" src="/image/rasm2.png" alt="" />
				</>
				<>
					<img className="w-[300px] h-[400px]" src="/image/rasm3.png" alt="" />
				</>
				<>
					<img className="w-[300px] h-[400px]" src="/image/rasm4.png" alt="" />
				</>
			</div>
		</Fragment>
	);
}
// Ras

// About
function About() {
	return (
		<Fragment>
			<div id="about" className="flex items-center justify-between px-[150px] mt-[200px]">
				<div className="ab-text">
					<h3>About us</h3>
					<p className=" text-[22px] font-[400] text-white">
						We are a trusted trading team specializing in <br /> luxury car sales in Dubai. Our mission is to <br /> provide premium-class vehicles with speed, <br /> safety, and convenience, ensuring
						a seamless <br /> buying and selling experience for our clients. <br /> <br /> Our goal is to be a leader in Dubai’s luxury car <br /> market by offering top-tier service and exclusive{" "}
						<br /> deals. Every client is our priority, and we take <br /> pride in delivering personalized solutions and <br /> the best market prices.
					</p>
					<button className="w-[202px] h-[54px] bg-[#1400FF] rounded-[60px] mt-[46px]">More</button>
				</div>
				<>
					<img src="/image/ferr.png" alt="" />
				</>
			</div>
		</Fragment>
	);
}
// About

// Fair
function Fair() {
	return (
		<Fragment>
			<div id="fair" className="mt-[100px]">
				<video className="w-[100%] rounded-[16px]" autoPlay muted loop playsInline src="/image/sls.mp4" />
			</div>
		</Fragment>
	);
}
// Fair

// Raqam
function Raqam() {
	return (
		<Fragment>
			<div id="raqam" className="flex items-center justify-between px-[200px] mt-[45px]">
				<div className="ram-1">
					<>
						<h3 className="text-[38px] font-[700] text-white">836M</h3>
						<p className="text-[15px] font-[400] text-[white]">CARS FOR SALE</p>
					</>
				</div>
				<div className="ram-1">
					<>
						<h3 className="text-[38px] font-[700] text-white">836M</h3>
						<p className="text-[15px] font-[400] text-[white]">CARS FOR SALE</p>
					</>
				</div>
				<div className="ram-1">
					<>
						<h3 className="text-[38px] font-[700] text-white">100M</h3>
						<p className="text-[15px] font-[400] text-[white]">CARS FOR SALE</p>
					</>
				</div>
				<div className="ram-1">
					<>
						<h3 className="text-[38px] font-[700] text-white">238M</h3>
						<p className="text-[15px] font-[400] text-[white]">CARS FOR SALE</p>
					</>
				</div>
			</div>
		</Fragment>
	);
}
// Raqam

// Chouse
function Chouse() {
	return (
		<Fragment>
			<div id="chouse" className="flex items-center justify-between px-[100px] mt-[100px] mb-[100px] mt-[300px]">
				<div className="chou-text">
					<img src="/image/f1.svg.png" alt="" />
					<h4 className="text-[white] font-[500] mt-[17px]">Special Financing Offers</h4>
					<p className="text-[15px] font-[400] text-[white] mt-[17px]">
						Our stress-free finance department that can <br />
						find financial solutions to save you money.
					</p>
				</div>
				<div className="chou-text">
					<img src="/image/f2.svg.png" alt="" />
					<h4 className="text-[white] font-[500] mt-[17px]">Trusted Car Dealership</h4>
					<p className="text-[15px] font-[400] text-[white] mt-[17px]">
						Our stress-free finance department that can <br />
						find financial solutions to save you money.
					</p>
				</div>
				<div className="chou-text">
					<img src="/image/f3.svg.png" alt="" />
					<h4 className="text-[white] font-[500] mt-[17px]">Transparent Pricing</h4>
					<p className="text-[15px] font-[400] text-[white] mt-[17px]">
						Our stress-free finance department that can <br />
						find financial solutions to save you money.
					</p>
				</div>
				<div className="chou-text">
					<img src="/image/f4.svg.png" alt="" />
					<h4 className="text-[white] font-[500] mt-[17px]">Expert Car Service</h4>
					<p className="text-[15px] font-[400] text-[white] mt-[17px]">
						Our stress-free finance department that can <br />
						find financial solutions to save you money.
					</p>
				</div>
			</div>
		</Fragment>
	);
}
// Chouse

// Maks
function Maks() {
	return (
		<Fragment>
			<div id="macs" className="flex items-center justify-around bg-[#010218] w-[100%] h-[613px]">
				<div className="flex items-center gap-[30px] mt-[100px]">
					<div className="maks">
						<img className="rounded-l-[20px]" src="/image/Container (6).png" alt="Audi A5" />
					</div>

					<div className="maks-text">
						<h4 className="text-white font-[500] mt-[17px]">Audi A5 – 2023</h4>

						<p className="text-[15px] font-[400] text-white mt-[5px]">
							2.0 D5 PowerPulse Momentum 5dr AWD… <br />
							Geartronic Estate
						</p>

						<div className="flex items-center gap-[10px] mt-[20px]">
							<img src="/image/Icon (1).svg" alt="" />
							<h5 className="text-white">500 Miles</h5>
						</div>

						<div className="flex items-center gap-[10px] mt-[20px]">
							<img src="/image/Icon (2).svg" alt="" />
							<h5 className="text-white">Petrol</h5>
						</div>

						<div className="flex items-center gap-[10px] mt-[20px]">
							<img src="/image/karob.svg" alt="" />
							<h5 className="text-white">Automatic</h5>
						</div>

						<h5 className="text-[14px] font-[400] text-white mt-[25px] line-through opacity-70">$50,000</h5>
						<h4 className="text-[20px] font-[700] text-white mt-[2px]">$45,000</h4>
					</div>
				</div>

				<div className="flex items-center gap-[30px] mt-[100px]">
					<div className="maks">
						<img className="rounded-l-[20px]" src="/image/Container (7).png" alt="Audi A5" />
					</div>

					<div className="maks-text">
						<h4 className="text-white font-[500] mt-[17px]">Audi A4 – 2022</h4>

						<p className="text-[15px] font-[400] text-white mt-[5px]">
							2.0 D5 PowerPulse Momentum 5dr AWD… <br />
							Geartronic Estate
						</p>

						<div className="flex items-center gap-[10px] mt-[20px]">
							<img src="/image/Icon (1).svg" alt="" />
							<h5 className="text-white">150 Miles</h5>
						</div>

						<div className="flex items-center gap-[10px] mt-[20px]">
							<img src="/image/Icon (2).svg" alt="" />
							<h5 className="text-white">Petrol</h5>
						</div>

						<div className="flex items-center gap-[10px] mt-[20px]">
							<img src="/image/karob.svg" alt="" />
							<h5 className="text-white">CVT</h5>
						</div>

						<h5 className="text-[14px] font-[400] text-white mt-[25px] line-through opacity-70">$120,000</h5>
						<h4 className="text-[20px] font-[700] text-white mt-[2px]">$120,000</h4>
					</div>
				</div>
			</div>
		</Fragment>
	);
}

// Maks

// Our
function Our() {
	return (
		<Fragment>
			<div id="our" className="flex items-center justify-between px-[100px] mt-[330px]">
				<h2 className="text-[40px] font-[700] text-white font-[DM Sans]">What our customers say</h2>
				<p className="text-[16px] font-[400] text-white mt-[5px] font-[DM Sans]">Rated 4.7 / 5 based on 28,370 reviews Showing our 4 & 5 star reviews</p>
			</div>
			<div id="our" className="flex items-center justify-between px-[100px] mt-[60px]">
				<div className="our-img">
					<img className="w-[450px] h-[470px] overflow-hidden" src="/image/gent2.jpg" alt="" />
				</div>
				<div className="our-text">
					<img src="/image/Container (8).png" alt="" />
					<h4 className="text-[18px] font-[500] mt-[17px] text-white font-[DM Sans]">Ali TUFAN</h4>
					<h5 className="text-[14px] font-[400] text-white mt-[5px] font-[DM Sans]">Designer</h5>
					<p className="text-[26px] font-[500] text-white mt-[34px] font-[DM Sans]">
						I'd suggest Macklin Motors Nissan Glasgow South to a friend <br />
						because I had great service from my salesman Patrick and all of <br />
						the team.
					</p>
				</div>
			</div>
		</Fragment>
	);
}
// Our
// Blog
function Blog() {
	return (
		<Fragment>
			<div className="flex items-center justify-between mt-[230px] px-[100px] ">
				<h1 className="text-[40px] font-[700] text-white font-[DM Sans]">Latest Blog Posts</h1>
				<h5 className="text-[16px] font-[400] text-white mt-[5px] font-[DM Sans]">View All</h5>
			</div>
			<div id="blog" className="flex items-center justify-between px-[100px] mt-[40px]">
				<div className="blog-1">
					<img className="w-[347px] h-[250px]" src="/image/Container (9).png" alt="" />
					<h5 className="text-[15px] font-[400] text-white mt-[20px]">admin November 22, 2023</h5>
					<p className="text-[22px] font-[500] text-white mt-[5px] font-[DM Sans]">
						2024 BMW ALPINA XB7 with exclusive details, <br />
					</p>
				</div>
				<div className="blog-2">
					<img className="w-[347px] h-[250px]" src="/image/Container (11).png" alt="" />
					<h5 className="text-[15px] font-[400] text-white mt-[20px]">admin November 22, 2023</h5>
					<p className="text-[22px] font-[500] text-white mt-[5px] font-[DM Sans]">
						BMW X6 M50i is designed to exceed your <br />
					</p>
				</div>
				<div className="blog-3">
					<img className="w-[347px] h-[250px]" src="/image/Container (10).png" alt="" />
					<h5 className="text-[15px] font-[400] text-white mt-[20px]">admin November 22, 2023</h5>
					<p className="text-[22px] font-[500] text-white mt-[5px] font-[DM Sans]">BMW X5 Gold 2024 Sport Review: Light on Sport</p>
				</div>
			</div>
		</Fragment>
	);
}
// Blog

// Touch
function Touch() {
	const phoneInput2 = useRef();
	useEffect(() => {
		IMask(phoneInput2.current, {
			mask: "+{998} 00(000)-00-00",
		});
	}, []);

	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [phone, setPhone] = useState("");

	const handleCratave = () => {
		const user = { name, email, phone };
		localStorage.setItem(user, JSON.stringify(user));
	};

	const handleDelete2 = () => {
		localStorage.clear();
	};

	return (
		<Fragment>
			<div id="touch" className="flex items-center justify-between px-[100px] mt-[230px] ">
				<div className="touch-text">
					<h1 className="text-[54px] font-[700] text-white font-[DM Sans]">
						Get in Touch <br /> <span className="text-[#1400FF]">With Us</span>
					</h1>
					<p className="text-[14px] font-[600] text-white mt-[20px] font-[DM Sans]">
						Enim tempor eget pharetra facilisis sed maecenas adipiscing. Eu leo <br /> molestie vel, ornare non id blandit netus.
					</p>
					<form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-[20px] mt-[40px]">
						<input
							className="w-[400px] h-[50px] pl-[20px] bg-transparent border-[1px] border-[#E0E0E0] rounded-[5px] text-white"
							type="text"
							placeholder="Name *"
							value={name}
							onChange={(e) => setName(e.target.value)}
						/>
						<br />
						<input
							className="w-[400px] h-[50px] pl-[20px] bg-transparent border-[1px] border-[#E0E0E0] rounded-[5px] text-white"
							type="email"
							placeholder="Email"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
						/>{" "}
						<br />
						<input
							ref={phoneInput2}
							className="w-[400px] h-[50px] pl-[20px] bg-transparent border-[1px] border-[#E0E0E0] rounded-[5px] text-white"
							type="tel"
							placeholder="Number *"
							value={phone}
							onChange={(e) => setPhone(e.target.value)}
						/>
						<button onClick={handleCratave} className="w-[400px] h-[50px] bg-[#1400FF] rounded-[5px] text-white mt-[20px]">
							Send
						</button>
						<button onClick={handleDelete2} className="w-[400px] h-[50px] bg-[red] rounded-[5px] text-white mt-[20px]">
							Delete
						</button>
					</form>
					<div>
						<div className="flex items-center gap-[15px] mt-[40px]">
							<div className="flex items-center gap-[15px]">
								<>
									<img src="/image/Frame 831.png" alt="" />
								</>
								<div>
									<h5 className="text-[16px] font-[400] text-white mt-[5px] font-[DM Sans]">Iphone</h5>
									<p className="text-[14px] font-[400] text-white mt-[5px] font-[DM Sans]">03 5432 1234</p>
								</div>
							</div>
							<div className="flex items-center gap-[15px]">
								<>
									<img src="/image/watsap.png" alt="" />
								</>
								<div>
									<h5 className="text-[16px] font-[400] text-white mt-[5px] font-[DM Sans]">Whats App</h5>
									<p className="text-[14px] font-[400] text-white mt-[5px] font-[DM Sans]">03 5432 1234</p>
								</div>
							</div>
							<div className="flex items-center gap-[15px]">
								<>
									<img src="/image/email.png" alt="" />
								</>
								<div>
									<h5 className="text-[16px] font-[400] text-white mt-[5px] font-[DM Sans]">EMAIL</h5>
									<p className="text-[14px] font-[400] text-white mt-[5px] font-[DM Sans]">03 5432 1234</p>
								</div>
							</div>
						</div>
					</div>
				</div>
				<>
					<img src="/image/Component 6.png" alt="" />
				</>
			</div>
		</Fragment>
	);
}
// Touch

// Footer
function Footer() {
	return (
		<Fragment>
			<div id="footer" className="w-[100%] h-[480px] bg-[#000312] text-white flex items-center justify-between px-[80px] mt-[80px]">
				<div className="footer-text1">
					<h1 className="text-[40px] font-[700]">AJ TRADING</h1>
					<p className="text-[12px] font-[500] mt-[20px] font-[DM Sans] text-[#FFFFFF99]">
						Secure Premium Vehicles for Extended Rental <br /> Duration Tailored to Your Mileage Needs.
					</p>
				</div>
				<div className="flex items-center gap-[100px]">
					<div className="footer-text2">
						<h4 className="text-[20px] font-[600]">Quick Links</h4> <br />
						<p className="text-[#FFFFFF99]">
							How it works <br /> <br />
							Featured <br /> <br />
							Partnership <br /> <br />
							Bussiness Relation
						</p>
					</div>
					<div className="footer-text3">
						<h4 className="text-[20px] font-[600]">Community</h4>
						<p className="text-[#FFFFFF99]">
							<br /> <br />
							Blog <br /> <br />
							Podcast <br /> <br />
							Invite a friend
						</p>
					</div>
					<div className="footer-text4">
						<h4 className="text-[20px] font-[600]">Socials</h4> <br />
						<p className="text-[#FFFFFF99]">
							Whats app <br /> <br />
							Instagram <br /> <br />
							Telegram <br /> <br />
							Facebook <br /> <br />
						</p>
					</div>
				</div>
			</div>
			<hr className="w-[100%] border-[1px] border-[#FFFFFF29]" />

			<div className="w-[100%] h-[80px] bg-[#000312] flex items-center justify-between px-[80px]">
				<h2 className="text-[16px] font-[400] text-[#FFFFFF99] mt-[20px] font-[DM Sans]">©2025 - All rights reserved</h2>
				<div className="flex items-center gap-[20px]">
					<h5 className="text-[16px] font-[400] text-[#FFFFFF99] mt-[20px] font-[DM Sans]">Privacy & Policy</h5>
					<h5 className="text-[16px] font-[400] text-[#FFFFFF99] mt-[20px] font-[DM Sans]">Terms & Conditions</h5>
				</div>
			</div>
		</Fragment>
	);
}
// Footer

export default function Home() {
	return (
		<div>
			<Conatiner />
			<Image />
			<Cards />
			<Btn />
			<Ras />
			<About />
			<Fair />
			<Raqam />
			<Chouse />
			<Maks />
			<Our />
			<Blog />
			<Touch />
			<Footer />
		</div>
	);
}
