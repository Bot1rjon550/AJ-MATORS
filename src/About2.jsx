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
					<h1 className="text-[86px] font-[900] text-white font-[Garamond] mt-[100px] ml-[100px]">ABUT US</h1>
				</div>
			</div>
		</Fragment>
	);
}
// Header

// About
function About2() {
	return (
		<Fragment>
			<div id="about2" className="flex items-center justify-between px-[150px] mt-[200px]">
				<div className="ab-text">
					<h3>About us</h3>
					<p className=" text-[22px] font-[400] text-white">
						We are a trusted trading team specializing in <br /> luxury car sales in Dubai. Our mission is to <br /> provide premium-class vehicles with speed, <br /> safety, and convenience, ensuring
						a seamless <br /> buying and selling experience for our clients. <br /> <br /> Our goal is to be a leader in Dubai’s luxury car <br /> market by offering top-tier service and exclusive{" "}
						<br /> deals. Every client is our priority, and we take <br /> pride in delivering personalized solutions and <br /> the best market prices.
					</p>
					<button className="w-[202px] h-[54px] bg-[#1400FF] rounded-[60px] text-white mt-[46px]">More</button>
				</div>
				<>
					<img src="/image/ferr.png" alt="" />
				</>
			</div>
		</Fragment>
	);
}
// About

// Vison
function Vison() {
	return (
		<Fragment>
			<div id="vison" className="flex items-center justify-between mt-[200px] text-white">
				<div className="vis-img">
					<img className="w-[600px] h-[500px]" src="/image/vision-car.png.png" alt="" />
				</div>
				<div className="vis-text mr-[200px]">
					<div>
						<h4 className="text-[35px] font-[600]">Mission</h4>
						<p className="text-[16px] font-[400]">
							Our mission as a trusted luxury automobile dealer is to create a unique <br />
							retail and service environment to meet our partner brands expected <br />
							service standards. At the same time, we are looking at ways to offer <br />
							premier customer service that guarantees 100% satisfaction at every touch <br />
							point.
						</p>
					</div>
					<div className="mt-[100px]">
						<h4 className="text-[35px] font-[600]">Mission</h4>
						<p className="text-[16px] font-[400]">
							Our mission as a trusted luxury automobile dealer is to create a unique <br />
							retail and service environment to meet our partner brands expected <br />
							service standards. At the same time, we are looking at ways to offer <br />
							premier customer service that guarantees 100% satisfaction at every touch <br />
							point.
						</p>
					</div>
				</div>
			</div>
		</Fragment>
	);
}
// Vison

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

export default function About() {
	return (
		<>
			<Conatiner />
			<Header />
			<About2 />
			<Vison />
			<Our />
			<Touch />
			<Footer />
		</>
	);
}
