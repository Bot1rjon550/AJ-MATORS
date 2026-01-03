import React, { useState, useEffect, Fragment } from "react";
import { useNavigate } from "react-router-dom";
import "./index.css";
import Cars from "./Cars";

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
			<div id="header3">
				<div className="flex items-center justify-center">
					<h1 className="text-[86px] font-[900] text-white font-[Garamond] mt-[100px] ml-[100px]">DETAIL</h1>
				</div>
			</div>
		</Fragment>
	);
}
// Header

// Nissan
function Nissan() {
	return (
		<Fragment>
			<div id="nissan" className="flex items-start justify-between px-[150px] mt-[100px]">
				<div>
					<img className="w-[600px] h-[600px]" src="/image/niss-1.png" alt="" />
				</div>
				<div className="flex flex-col gap-[10px]">
					<img src="/image/r1.png" alt="" />
					<img src="/image/r2.png" alt="" />
					<img src="/image/r3.png" alt="" />
					<img src="/image/r4.png" alt="" />
				</div>
				<div className="niss-text text-white w-[362px] h-[598px] bg-[#010218] rounded-[20px] px-[20px] py-[10px]">
					<h3 className="text-[22px] font-[700]">Nissan GT - RNissan GT - R</h3>
					<p className="text-[14px] font-[400] mt-[10px] text-[#A1A1A1]">
						NISMO has become the embodiment of <br /> Nissan's outstanding performance
					</p>
					<div>
						<div className="flex items-center justify-between mt-[30px]">
							<h4 className="text-[20px] font-[500] text-white">
								Year <br /> <br />
								Warranty <br /> <br />
								Drive Type <br /> <br />
								Year <br /> <br />
								Warranty <br /> <br />
								Drive Type <br /> <br />
							</h4>
							<p>
								2025 <br /> <br />
								Manufacturer Warranty <br /> <br />
								All Wheel Drive <br /> <br />
								2025 <br /> <br />
								Manufacturer Warranty <br /> <br />
								All Wheel Drive <br /> <br />
							</p>
						</div>
						<button className="mt-[30px] w-[300px] h-[50px] bg-[#1400FF] rounded-[5px] text-white">Buy Now</button>
					</div>
				</div>
			</div>
		</Fragment>
	);
}
// Nissan

// Dest
function Dest() {
	return (
		<Fragment>
			<div className="w-[1220px] bg-[#010218] ml-[150px] mt-[30px]">
				<h3 className="text-[24px] font-[600] text-white px-[25px] mt-[100px]">Description</h3>
				<p className="text-[20px] font-[400] text-[#A1A1A1] px-[25px] mt-[10px]">
					Honestly, this one is an automotive fever dream made real by the madmen at Venuum Dubai. They took an already track-ready <br /> Maserati MC20 and turned it into this: The MC20 Cerberus. The
					Cerberus is a carbon-clad missile that doesn't just push the envelope - <br /> it shreds it, burns the pieces, and scatters the ashes across the Autobahn.
				</p>
			</div>
			<div id="dest" className="flex items-start pt-[30px] justify-between px-[25px] text-white w-[1220px] h-[230px] bg-[#010218] ml-[150px]">
				<div className="dest-1">
					<h4 className="text-[24px] font-[600]">Exterior Details:</h4>
					<p>Body Panels:</p>
					<h5>
						- Carbon Fiber Wide Back Fenders - <br /> Carbon Fiber Wide Front Fenders - <br /> Carbon Fiber Side Skirts - <br /> Carbon Fiber Front Splitter - <br />  Carbon Fiber Back Bumper
						Replacement <br />
					</h5>
				</div>
				<div className="dest-1">
					<h4 className="text-[24px] font-[600]">Exterior Details:</h4>
					<p>Body Panels:</p>
					<h5>
						- Carbon Fiber Wide Back Fenders - <br /> Carbon Fiber Wide Front Fenders - <br /> Carbon Fiber Side Skirts - <br /> Carbon Fiber Front Splitter - <br />  Carbon Fiber Back Bumper
						Replacement <br />
					</h5>
				</div>
				<div className="dest-1">
					<h4 className="text-[24px] font-[600]">Exterior Details:</h4>
					<p>Body Panels:</p>
					<h5>
						- Carbon Fiber Wide Back Fenders - <br /> Carbon Fiber Wide Front Fenders - <br /> Carbon Fiber Side Skirts - <br /> Carbon Fiber Front Splitter - <br />  Carbon Fiber Back Bumper
						Replacement <br />
					</h5>
				</div>
			</div>
		</Fragment>
	);
}
// Dest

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

// Footer
function Footer() {
	return (
		<Fragment>
			<div id="footer" className="w-[100%] h-[480px] bg-[#000312] text-white flex items-center justify-between px-[80px] mt-[216px]">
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

export default function Detail() {
	return (
		<>
			<Conatiner />
			<Header />
			<Nissan />
			<Dest />
			<Cards />
			<Blog />
			<Footer />
		</>
	);
}
