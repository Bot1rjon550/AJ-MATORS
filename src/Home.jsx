import React, { useState, useEffect, Fragment } from "react";
import "./index.css";

// container
function Container() {
	return (
		<Fragment>
			<div className="container w-[100%] h-[48px] bg-[#000000] container mx-auto">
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
					<div className="flex items-center gap-[24px]">
						<img src="/image/wishi.png" alt="" />
						<img src="/image/Cart1 with buy.png" alt="" />
					</div>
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
			<header className="w-[100%] flex items-center justify-between px-[135px] py-[40px] container mx-auto">
				<div className="hea-text ">
					<p className="text-[#000000] text-[16px] font-[400] leading-[24px]">
						Woman’s Fashion <span className="text-[#000000] text-[18px] font-[400] leading-[24px] ml-[51px]">></span> <br /> <br />
						Men’s Fashion <span className="text-[#000000] text-[18px] font-[400] leading-[24px] ml-[51px]">></span> <br /> <br />
						Electronics <br /> <br />
						Home & Lifestyle <br /> <br />
						Medicine <br /> <br />
						Sports & Outdoor <br /> <br />
						Baby’s & Toys <br /> <br />
						Groceries & Pets <br /> <br />
						Health & Beauty <br />
					</p>
				</div>
				<div id="hea-2" className="w-[892px] h-[344px] bg-[#000000] flex items-center justify-between px-[64px]">
					<div className="hea-2_text">
						<div className="flex items-center gap-[24px]">
							<img src="/image/apple-logo.png" alt="" />
							<h4 className="text-[#FAFAFA] text-[16px] font-[400]">iPhone 14 Series</h4>
						</div>
						<h1 className="text-[#FAFAFA] text-[48px] font-[600] mt-[20px]">
							Up to 10% <br /> off Voucher
						</h1>
						<h5 className="text-[#FAFAFA] text-[16px] font-[5 00] mt-[20px]">Shop Now</h5>
					</div>
					<img src="/image/iph-14pro.png" alt="" />
				</div>
			</header>
		</Fragment>
	);
}
// Header

// Time
function Time() {
	return (
		<Fragment>
			<div id="time" className="w-[100%] flex items-center justify-between px-[135px] py-[140px] container mx-auto">
				<div className="time-text">
					<div className="flex items-center gap-[14px]">
						<img src="/image/red.png" alt="" />
						<h3 className="text-[#DB4444] text-[16px] font-[600] leading-[48px]">Today’s</h3>
					</div>
					<h2 className="text-[#000000] text-[36px] font-[600] leading-[48px] mt-[24px]">Flash Sales</h2>
				</div>
			</div>
		</Fragment>
	);
}
// Time

// Cards
function Cards() {
	const [cards, setCards] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		fetch("https://fakestoreapi.com/products")
			.then((res) => res.json())
			.then((data) => {
				setCards(data);
				setLoading(false);
			})
			.catch((err) => {
				console.log(err);
				setLoading(false);
			});
	}, []);

	if (loading) {
		return <p className="text-center mt-10">Loading...</p>;
	}

	return (
		<section className="px-[135px] py-[40px] container mx-auto">
			<div className="grid grid-cols-4 gap-[30px]">
				{cards.map((item) => (
					<div key={item.id} className="border 1px solid border-amber-700 p-4 rounded">
						<img src={item.image} alt={item.title} className="h-[200px] mx-auto object-contain" />

						<h3 className="mt-3 text-[22px] font-semibold line-clamp-2">{item.title}</h3>

						<p className="mt-2 text-red-500 font-bold">${item.price}</p>

						<button className="mt-4 w-full bg-green-600 text-white py-2 rounded">Add to Cart</button>
					</div>
				))}
			</div>
		</section>
	);
}

// Cards

// by
function By() {
	return (
		<Fragment>
			<div id="by" className="w-[100%] flex items-center justify-between px-[135px] py-[140px] container mx-auto">
				<div className="by-text">
					<div className="flex items-center gap-[14px]">
						<img src="/image/red.png" alt="" />
						<h3 className="text-[#DB4444] text-[16px] font-[600] leading-[48px]">Categories</h3>
					</div>
					<h2 className="text-[#000000] text-[36px] font-[600] leading-[48px] mt-[24px]">Browse By Category</h2>
				</div>
			</div>
		</Fragment>
	);
}
// by

// iph
function Iph() {
	return (
		<Fragment>
			<div id="iph" className="w-[100%] flex items-center justify-between px-[135px] py-[60px] container mx-auto">
				<div className="iph-1">
					<img src="/image/iph-1.png" alt="" />
					<h3 className="text-[#000000] text-[16px] font-[400] leading-[48px] mt-[16px]">Phones</h3>
				</div>
				<div className="iph-2">
					<img src="/image/comp.png" alt="" />
					<h3 className="text-[#000000] text-[16px] font-[400] leading-[48px] mt-[16px]">Computers</h3>
				</div>
				<div className="iph-2">
					<img src="/image/smart-watch.png" alt="" />
					<h3 className="text-[#000000] text-[16px] font-[400] leading-[48px] mt-[16px]">SmartWatch</h3>
				</div>
				<div className="iph-4">
					<img src="/image/Category-Camera.png" alt="" />
					<h3 className="text-[#FAFAFA] text-[16px] font-[400] leading-[48px] mt-[16px]">Camera</h3>
				</div>
				<div className="iph-5">
					<img src="/image/quloqchin.png" alt="" />
					<h3 className="text-[#000000] text-[16px] font-[400] leading-[48px] mt-[16px]">HeadPhones</h3>
				</div>
				<div className="iph-6">
					<img src="/image/Category-Gamepad.png" alt="" />
					<h3 className="text-[#000000] text-[16px] font-[400] leading-[48px] mt-[16px]">Gaming</h3>
				</div>
			</div>
		</Fragment>
	);
}
// iph

//Best

//All
function All() {
	return (
		<Fragment>
			<div id="all" className="w-[100%] flex items-center justify-between px-[135px] py-[140px] container mx-auto">
				<div className="all-text">
					<div className="flex items-center gap-[14px]">
						<img src="/image/red.png" alt="" />
						<h4 className="text-[#DB4444] text-[16px] font-[600] leading-[48px]">This Month</h4>
					</div>
					<h1 className="text-[#000000] text-[36px] font-[600] leading-[48px] mt-[20px]">Best Selling Products</h1>
				</div>
				<div className="all-btn">
					<button className="px-[48px] py-[16px] bg-[#DB4444] text-[16px] text-[#FAFAFA] font-[600]">View All</button>
				</div>
			</div>
		</Fragment>
	);
}
//All

function Best() {
	const [best, setBest] = useState([]);

	useEffect(() => {
		fetch("https://fakestoreapi.com/products")
			.then((res) => res.json())
			.then((data) => {
				setBest(data);
			})
			.catch((err) => {
				console.log(err);
			});
	}, []);

	return (
		<Fragment>
			<div id="best" className="px-[135px] py-[40px] container mx-auto">
				<div className="grid grid-cols-4 gap-[30px]">
					{best.map((item) => (
						<div key={item.id} className="border 1px solid border-amber-700 p-4 rounded">
							<img src={item.image} alt={item.title} className="h-[200px] mx-auto object-contain" />
							<h3 className="text-[#000000] text-[18px] font-[600] mt-[16px]">{item.title}</h3>
							<p className="text-[red] text-[16px] font-[700]">${item.price}</p>
							<button className="mt-4 w-full bg-green-600 text-white py-2 rounded">Add to Cart</button>
						</div>
					))}
				</div>
			</div>
		</Fragment>
	);
}

//Best

// Music
function Music() {
	return (
		<Fragment>
			<div id="music" className="w-[1255px] h-[500px] bg-[#000000] flex items-center justify-between px-[56px] py-[70px] ml-[135px] mt-[140px] container mx-auto">
				<div className="mus-text">
					<h4 className="text-[#00FF66] text-[16px] font-[600]">Categories</h4>
					<h1 className="text-[#FAFAFA] text-[48px] font-[600] mt-[32px]">
						Enhance Your <br /> Music Experience
					</h1>

					<div className="hour flex items-center gap-[24px] mt-[32px]">
						<div className="w-[62px] h-[62px] bg-[#FFFFFF] rounded-[50%] flex flex-col items-center justify-center">
							<h4 className="text-[#000000] text-[16px] font-[600]">23</h4>
							<p className="text-[#000000] text-[11px] font-[400]">Hours</p>
						</div>
						<div className="w-[62px] h-[62px] bg-[#FFFFFF] rounded-[50%] flex flex-col items-center justify-center">
							<h4 className="text-[#000000] text-[16px] font-[600]">05</h4>
							<p className="text-[#000000] text-[11px] font-[400]">Days</p>
						</div>
						<div className="w-[62px] h-[62px] bg-[#FFFFFF] rounded-[50%] flex flex-col items-center justify-center">
							<h4 className="text-[#000000] text-[16px] font-[600]">59</h4>
							<p className="text-[#000000] text-[11px] font-[400]">Minutes</p>
						</div>
						<div className="w-[62px] h-[62px] bg-[#FFFFFF] rounded-[50%] flex flex-col items-center justify-center">
							<h4 className="text-[#000000] text-[16px] font-[600]">35</h4>
							<p className="text-[#000000] text-[11px] font-[400]">Seconds</p>
						</div>
					</div>
					<button className="px-[48px] py-[16px] bg-[#00FF66] text-[#FAFAFA] text-[16px] font-[600] mt-[32px] rounded">Buy Now!</button>
				</div>
				<div className="mus-img">
					<img src="/image/694.png" alt="" />
				</div>
			</div>
		</Fragment>
	);
}
// Music

//All
function All3() {
	return (
		<Fragment>
			<div id="all2" className="w-[100%] flex items-center justify-between px-[135px] py-[140px] container mx-auto">
				<div className="all-text">
					<div className="flex items-center gap-[14px]">
						<img src="/image/red.png" alt="" />
						<h4 className="text-[#DB4444] text-[16px] font-[600] ">This Month</h4>
					</div>
					<h1 className="text-[#000000] text-[36px] font-[600] mt-[20px]">Best Selling Products</h1>
				</div>
				<div className="all-btn">
					<button className="px-[48px] py-[16px] bg-[#DB4444] text-[16px] text-[#FAFAFA] font-[600]">View All</button>
				</div>
			</div>
		</Fragment>
	);
}
//All

// Cards2
function Cards2() {
	const [cards2, setCards2] = useState([]);

	useEffect(() => {
		fetch("https://fakestoreapi.com/products")
			.then((res) => res.json())
			.then((data) => {
				setCards2(data);
			});
	}, []);

	return (
		<section className="px-[135px] py-[40px] container mx-auto">
			<div className="grid grid-cols-4 gap-[30px]">
				{cards2.map((item) => (
					<div key={item.id} className="border 1px solid border-grey-900 p-4 rounded">
						<img src={item.image} alt={item.title} className="h-[200px] mx-auto object-contain" />

						<h3 className="mt-3 text-[22px] font-semibold line-clamp-2">{item.title}</h3>

						<p className="mt-2 text-red-500 font-bold">${item.price}</p>

						<button className="mt-4 w-full bg-green-600 text-white py-2 rounded">Add to Cart</button>
					</div>
				))}
			</div>
		</section>
	);
}

// Cards2

// by2
function By2() {
	return (
		<Fragment>
			<div id="by" className="w-[100%] flex items-center justify-between px-[135px] py-[140px] container mx-auto">
				<div className="by-text">
					<div className="flex items-center gap-[14px]">
						<img src="/image/red.png" alt="" />
						<h3 className="text-[#DB4444] text-[16px] font-[600] leading-[48px]">Featured</h3>
					</div>
					<h2 className="text-[#000000] text-[36px] font-[600] leading-[48px] mt-[24px]">New Arrival</h2>
				</div>
			</div>
		</Fragment>
	);
}
// by2

// New
function New() {
	return (
		<Fragment>
			<div id="new" className="w-[100%] flex items-center justify-between px-[135px] py-[140px] container mx-auto">
				<div className="w-[570px] h-[600px] rounded-[5px] bg-[#000000] px-[30px]">
					<div className="new-1 pt-[440px]">
						<h3 className="text-[#FFFFFF] text-[24px] font-[600]">PlayStation 5</h3>
						<p className="text-[#FFFFFF] text-[14px] font-[400] mt-[16px]">
							Black and White version of the PS5 <br />
							coming out on sale.
						</p>
						<h5 className="text-[#FFFFFF] text-[16px] font-[500] mt-[16px]">Shop Now</h5>
					</div>
				</div>

				<div id="neww-1" className="w-[570px] h-[284px] rounded-[5px] bg-[#0D0D0D] px-[30px] flex items-center justify-between px-[24px] py-[138px] mt-[-300px]">
					<div className="neww-tx">
						<h2 className="text-[white] text-[36px] font-[600] leading-[48px]">Women’s Collections</h2>
						<p className="text-[#ffffff] text-[14px] font-[400] mt-[16px]">
							Featured woman collections that <br /> give you another vibe.
						</p>
						<h5 className="text-[white] text-[16px] font-[500] mt-[16px]">Shop Now</h5>
					</div>
					<img src="/image/shi.png" alt="" />
				</div>
			</div>
			<div className="flex items-center gap-[30px] ml-[830px] mt-[-420px]">
				<div id="car" className="w-[290px] h-[284px] px-[20px] py-[30px] bg-[#000000]">
					<div className="car-1 px-[24px] py-[110px] pt-[60px]">
						<h2 className="text-[white] text-[24px] font-[600]">Women’s Collections</h2>
						<p className="text-[#ffffff] text-[14px] font-[400] mt-[6px]">
							Featured woman collections that <br /> give you another vibe.
						</p>
						<h5 className="text-[white] text-[12px] font-[500] mt-[16px]">Shop Now</h5>
					</div>
				</div>{" "}
				<div id="car" className="w-[290px] h-[284px] px-[20px] py-[30px] bg-[#000000]">
					<div className="car-1 px-[24px] py-[110px] pt-[60px]">
						<h2 className="text-[white] text-[24px] font-[600]">Women’s Collections</h2>
						<p className="text-[#ffffff] text-[14px] font-[400] mt-[6px]">
							Featured woman collections that <br /> give you another vibe.
						</p>
						<h5 className="text-[white] text-[12px] font-[500] mt-[16px]">Shop Now</h5>
					</div>
				</div>
			</div>
		</Fragment>
	);
}
// New

// Fast
function Fast() {
	return (
		<Fragment>
			<div id="fast" className="w-[100%] flex items-center justify-between px-[135px] mt-[140px] container mx-auto">
				<div className="fast-1">
					<img className="ml-[70px]" src="/image/Services.png" alt="" />
					<h2 className="text-[#000000] text-[22px] font-[600] mt-[24px]">FREE AND FAST DELIVERY</h2>
					<p className="text-[#000000] text-[14px] font-[500] mt-[16px]">Free delivery for all orders over $140</p>
				</div>
				<div className="fast-1">
					<img className="ml-[70px]" src="/image/Services (1).png" alt="" />
					<h2 className="text-[#000000] text-[22px] font-[600] mt-[24px]">24/7 CUSTOMER SERVICE</h2>
					<p className="text-[#000000] text-[14px] font-[500] mt-[16px]">Friendly 24/7 customer support</p>
				</div>
				<div className="fast-1">
					<img className="ml-[70px]" src="/image/Services (2).png" alt="" />
					<h2 className="text-[#000000] text-[22px] font-[600] mt-[24px]">MONEY BACK GUARANTEE</h2>
					<p className="text-[#000000] text-[14px] font-[500] mt-[16px]">We reurn money within 30 days</p>
				</div>
			</div>
		</Fragment>
	);
}
// Fast

// Footer
function Footer() {
	return (
		<Fragment>
			<footer className="w-[100%] h-[440px] bg-[#000000] flex items-center justify-between px-[135px] mt-[80px] container mx-auto">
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

export default function Home() {
	return (
		<div>
			<Container />
			<Navbar />
			<Header />
			<Time />
			<Cards />
			<By />
			<Iph />
			<All />
			<Best />
			<Music />
			<All3 />
			<Cards2 />
			<By2 />
			<New />
			<Fast />
			<Footer />
		</div>
	);
}
