import React, { useState, useEffect, Fragment } from "react";
import { useNavigate } from "react-router-dom";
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
			<div id="header2">
				<div className="flex items-center justify-center">
					<h1 className="text-[86px] font-[900] text-white font-[Garamond] mt-[100px] ml-[100px]">Cars</h1>
				</div>
			</div>
			<div className="flex items-center justify-between px-[150px]">
				<h1 className="text-[40px] font-[700] text-white font-[Garamond] mt-[120px]">Explore All Vehicles</h1>
				<div className="flex items-center gap-[50px] mt-[120px]">
					<div>
						<h4 className="text-[17px] font-[700] text-white">Brand</h4>
						<p className="text-[13px] font-[500] text-[#90A3BF]">Select your city</p>
					</div>
					<div>
						<h4 className="text-[17px] font-[700] text-white">Model</h4>
						<p className="text-[13px] font-[500] text-[#90A3BF]">Select your city</p>
					</div>
					<div>
						<h4 className="text-[17px] font-[700] text-white">Price</h4>
						<p className="text-[13px] font-[500] text-[#90A3BF]">Select your city</p>
					</div>
				</div>
			</div>
		</Fragment>
	);
}
// Header

// Sport
function Sport() {
	return (
		<Fragment>
			<div id="sport" className="flex items-center justify-between px-[150px]">
				<div className="sport-1 w-[333px] h-[913px] bg-[#010218] px-[20px] py-[20px] mt-[75px]">
					<div className="mt-[30px] ">
						<h4 className="text-[20px] font-[600] text-white">
							✅ Sport (10) <br /> <br />
							✅ SUV (12) <br /> <br />
							✅ MPV (16) <br /> <br />
							✅ Sedan (20) <br /> <br />
							✅ Coupe (14) <br /> <br />
							✅ Hatchback (14) <br /> <br />
						</h4>
					</div>
					<div className="mt-[80px]">
						<h4 className="text-[20px] font-[600] text-white">
							✅ Sport (10) <br /> <br />
							✅ SUV (12) <br /> <br />
							✅ MPV (16) <br /> <br />
							✅ Sedan (20) <br /> <br />
							✅ Coupe (14) <br /> <br />
							✅ Hatchback (14) <br /> <br />
						</h4>
					</div>
					<h5 className="text-[12px] font-[600] text-white">P R I C E</h5>
					<h4 className="text-[18px] font-[600] text-white mt-[10px]">Max. $100.00</h4>
				</div>

				<div id="cards" className="grid grid-cols-3 gap-[30px] mt-[70px] px-[50px]">
					<div className="card-1 w-[270px] h-[440px] rounded-[16px] border-[1px] border-[#FFFFFF] bg-[#000312]">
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

					<div className="card-2 w-[270px] h-[440px] rounded-[16px] border-[1px] border-[#FFFFFF] bg-[#000312]">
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

					<div className="card-3 w-[270px] h-[440px] rounded-[16px] border-[1px] border-[#FFFFFF] bg-[#000312]">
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
					<div className="card-4 w-[270px] h-[440px] rounded-[16px] border-[1px] border-[#FFFFFF] bg-[#000312]">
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
					<div className="card-5 w-[270px] h-[440px] rounded-[16px] border-[1px] border-[#FFFFFF] bg-[#000312]">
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
					<div className="card-6 w-[270px] h-[440px] rounded-[16px] border-[1px] border-[#FFFFFF] bg-[#000312]">
						<img className="rounded-[16px]" src="/image/car4.png" alt="" />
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
				</div>
			</div>
		</Fragment>
	);
}
// Sport

// Blog
function Blog() {
	return (
		<Fragment>
			<div className="flex items-center justify-between mt-[230px] px-[150px] ">
				<h1 className="text-[40px] font-[700] text-white font-[DM Sans]">Latest Blog Posts</h1>
				<h5 className="text-[16px] font-[400] text-white mt-[5px] font-[DM Sans]">View All</h5>
			</div>
			<div id="blog" className="flex items-center justify-between px-[150px] mt-[40px]">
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
				<div className="blog-3 ml-[30px]">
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

export default function Cars() {
	return (
		<Fragment>
			<Conatiner />
			<Header />
			<Sport />
			<Blog />
			<Footer />
		</Fragment>
	);
}
