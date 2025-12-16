import React, { Fragment } from "react";

// Container
// container
function Container() {
	return (
		<Fragment>
			<div className="container w-[100%] h-[48px] bg-[#000000]">
				<h3 className="text-[#FAFAFA] text-[14px] font-[400] leading-[48px] text-center">
					Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%! <span className="text-[14px] font-[600] text-[#FAFAFA] ml-[8px] animate-pulse">ShopNow</span>
				</h3>
			</div>
		</Fragment>
	);
}
// container

// Navbar
function Navbar() {
	return (
		<Fragment>
			<nav className="w-[100%] flex items-center justify-between px-[135px] py-[40px]">
				<div>
					<h1 className="text-[#000000] text-[24px] font-[700]">Exclusive</h1>
				</div>
				<div className="links text-[#000000] text-[16px] font-[400] flex items-center gap-[48px]">
					<a href="#">Home</a>
					<a href="#">Contact</a>
					<a href="#">About</a>
					<a href="#">Sign Up</a>
				</div>

				<div className="flex items-center gap-[24px]">
					<form className="flex items-center gap-[8px]">
						<input className="w-[243px] h-[38px] bg-[#F5F5F5] text-[12px] text-[#000000] font-[400] pl-[20px]" type="search" placeholder="What are you looking for?" />
						<img className="ml-[-40px]" src="/image/search.png" alt="" />
					</form>
				</div>
			</nav>
			<hr />
		</Fragment>
	);
}
// Navbar

// Header
function Header() {
	return (
		<Fragment>
			<header className="w-[100%] flex items-center justify-between px-[135px] py-[40px]">
				<div className="hea-img">
					<img src="/image/Side Image.png" alt="" />
				</div>
				<div className="hea-text">
					<h2 className="text-[36px] font-[500] text-[#000000]">Create an account</h2>
					<p className="text-[16px] font-[400] text-[#000000] mt-[24px]">Enter your details below</p>
					<form className="flex flex-col mt-[48px]">
						<input className="w-[370px] h-[32px] border pl-[20px] bg-none border" type="text" placeholder="Name" />
						<input className="w-[370px] h-[32px] border pl-[20px] bg-none border mt-[20px]" type="email" placeholder="Email or Phone Number" />
						<input className="w-[370px] h-[32px] border pl-[20px] bg-none border mt-[20px]" type="password" placeholder="Password" />
					</form>
					<div className="flex flex-col ">
						<button id="getBtn" className="w-[371px] h-[56px] bg-[#DB4444] text-[16px] text-[#FAFAFA] font-[600] mt-[20px]">
							Create Account
						</button>
						<button id="setBtn" className="w-[371px] h-[56px] bg-none border border-[#00000066] text-[16px] text-[#000000] font-[600] mt-[16px]">
							Sign up with Google
						</button>
					</div>
					<h5 className="text-[#000000] text-[16px] font-[400] mt-[20px] ml-[60px]">
						Already have account? <span className="text-[#000000] text-[16px] font-[700] mt-[32px] ml-[10px]">Log in</span>
					</h5>
				</div>
			</header>
		</Fragment>
	);
}
// Header

// Footer
function Footer() {
	return (
		<Fragment>
			<footer className="w-[100%] h-[440px] bg-[#000000] flex items-center justify-between px-[135px] mt-[80px]">
				<div className="for-1">
					<h4>Exclusive Subscribe</h4>
					<p>Get 10% off your first order</p>
				</div>
				<div className="for-2">
					<h4>Support</h4>
					<p>
						111 Bijoy sarani, Dhaka, <br /> <br /> DH 1515, Bangladesh. exclusive@gmail.com <br /> <br /> +88015-88888-9999
					</p>
				</div>
				<div className="for-3">
					<h4>Account</h4>
					<p>
						My Account <br />
						Login / Register <br />
						Cart <br />
						Wishlist <br />
						Shop
					</p>
				</div>
				<div className="for-4">
					<h4>Quick Link</h4>
					<p>
						Privacy Policy <br />
						Terms Of Use <br />
						FAQ <br />
						Contact <br />
					</p>
				</div>
				<div className="for-5">
					<h4>Download App</h4>
					<span>Save $3 with App New User Only</span>
					<div className="flex items-center gap-[24px] mt-[10px]">
						<img src="/image/Qr Code.png" alt="" />
						<div>
							<img src="/image/AppStore.png" alt="" />
							<img src="/image/AppStore.png" alt="" />
						</div>
					</div>
					<div className="flex items-center gap-[24px] mt-[10px]">
						<img src="/image/Icon-Facebook.png" alt="" />
						<img src="/image/Icon-Facebook.png" alt="" />
						<img src="/image/Icon-Facebook.png" alt="" />
						<img src="/image/Icon-Facebook.png" alt="" />
					</div>
				</div>
			</footer>
		</Fragment>
	);
}
// Footer

export default function Login() {
	return (
		<div>
			<Container />
			<Navbar />
			<Header />
			<Footer />
		</div>
	);
}
