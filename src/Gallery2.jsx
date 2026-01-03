import React, { useState, useEffect, Fragment, useRef } from "react";
import { useNavigate } from "react-router-dom";
import IMask from "imask";

import "./index.css";

// container

function Conatiner() {
	return (
		<Fragment>
			<nav className="flex items-center justify-between px-[150px] py-[31px]">
				<h1 className="text-[#FFFFFF] text-[30px] font-[700] font-[Bebas Neue]">AJ MOTORS GROUP</h1>
				<div className="links">
					<a href="#">Home </a>
					<a href="#">Cars</a>
					<a href="#">About</a>
					<a href="#">Contact</a>
					<a href="#">Gallery</a>
					<button className="px-[26px] py-[10px] bg-[#1400FF] text-[#FFFFFF] rounded-[46px] text-[15px] font-[500]">Contact us</button>
				</div>
			</nav>
		</Fragment>
	);
}
// container

// Header
function Header() {
	return (
		<Fragment>
			<div id="header4">
				<div className="flex items-center justify-center">
					<h1 className="text-[86px] font-[900] text-white font-[Garamond] mt-[100px] ml-[100px]">GALLERY</h1>
				</div>
			</div>
		</Fragment>
	);
}
// Header

// Gallery
function Gallery2() {
	return (
		<Fragment>
			<div id="gallery2" className="grid grid-cols-3 gap-[30px] px-[150px] mt-[100px]">
				<img className="w-[400px] h-[400px]" src="/image/r9.png" alt="" />
				<img className="w-[400px] h-[400px]" src="/image/g10.png" alt="" />
				<img className="w-[400px] h-[400px]" src="/image/g11.png" alt="" />
				<img src="/image/g4.png" alt="" />
				<img src="/image/g5.png" alt="" />
				<img src="/image/g4.png" alt="" />
				<img className="w-[400px] h-[400px]" src="/image/g6.png" alt="" />
				<img className="w-[400px] h-[400px]" src="/image/g7.png" alt="" />
				<img className="w-[400px] h-[400px]" src="/image/g8.png" alt="" />
			</div>
		</Fragment>
	);
}
// Gallery

// Cards
function Cards() {
	return (
		<Fragment>
			<div className=" mt-[130px]">
				<h1 className="text-[#FFFFFF] text-[30px] font-[700] font-[Bebas Neue] px-[150px] mt-[100px]">Recommends</h1>
			</div>
			<div id="cards" className="grid grid-cols-4 gap-[30px] mt-[50px] px-[150px]">
				<div className="card-1 w-[300px] h-[440px] rounded-[16px] border-[1px] border-[#FFFFFF] bg-[#000312]">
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

				<div className="card-2 w-[300px] h-[440px] rounded-[16px] border-[1px] border-[#FFFFFF] bg-[#000312]">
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

				<div className="card-3 w-[300px] h-[440px] rounded-[16px] border-[1px] border-[#FFFFFF] bg-[#000312]">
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
				<div className="card-4 w-[300px] h-[440px] rounded-[16px] border-[1px] border-[#FFFFFF] bg-[#000312]">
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
			</div>
		</Fragment>
	);
}

// Cards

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

	const handleDelete = () => {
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
							className="w-[400px] h-[50px] pl-[20px] bg-transparent border-[1px] border-[#E0E0E0] rounded-[50px] text-white"
							type="text"
							placeholder="Name *"
							value={name}
							onChange={(e) => setName(e.target.value)}
						/>
						<br />
						<input
							className="w-[400px] h-[50px] pl-[20px] bg-transparent border-[1px] border-[#E0E0E0] rounded-[50px] text-white"
							type="email"
							placeholder="Email"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
						/>{" "}
						<br />
						<input
							ref={phoneInput2}
							className="w-[400px] h-[50px] pl-[20px] bg-transparent border-[1px] border-[#E0E0E0] rounded-[50px] text-white"
							type="tel"
							placeholder="Number *"
							value={phone}
							onChange={(e) => setPhone(e.target.value)}
						/>
						<button onClick={handleCratave} className="w-[400px] h-[50px] bg-[#1400FF] rounded-[5px] text-white mt-[20px]">
							Send
						</button>
						<button onClick={handleDelete} className="w-[400px] h-[50px] bg-[red] rounded-[5px] text-white mt-[20px]">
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
			<div id="footer" className="w-[100%] h-[480px] bg-[#000312] text-white flex items-center justify-between px-[80px] mt-[160px]">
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

export default function Gallery() {
	return (
		<>
			<Conatiner />
			<Header />
			<Gallery2 />
			<Cards />
			<Touch />
			<Footer />
		</>
	);
}
