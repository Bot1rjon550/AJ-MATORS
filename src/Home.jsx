import "../src/index.css";

// navbar
function Navbar() {
	return (
		<nav className="flex items-center justify-between px-[200px] py-[50px]">
			<div className="links-1 flex items-center gap-[48px]">
				<a href="#">Home</a>
				<a href="#">About</a>
				<a href="#">Menu</a>
				<a href="#">Reservation</a>
			</div>
			<div>
				<img src="/image/nav-logo.png" alt="" />
			</div>
			<div className="links-2 flex items-center gap-[48px]">
				<a href="#">Pages</a>
				<a href="#">Shop</a>
				<a href="#">Contact</a>
			</div>
			<div className="logo-img flex items-center gap-[48px]">
				<img src="/image/search.png" alt="" />
				<img src="/image/shopping-bag.png" alt="" />
			</div>
		</nav>
	);
}
// navbar

// header

function Header() {
	return (
		<header>
			<div className="hea-text px-[200px] pt-[150px]">
				<h1>
					Enjoy Your <br />
					Morning Coffee.
				</h1>
				<p>
					The coofee is brewed by fist roasting the green coffee <br /> beans over hot coals in brazier. given to Opportunity
				</p>
				<div className="mt-[60px]">
					<button>Test Coffee</button>
				</div>
			</div>
		</header>
	);
}
// header

// Best
function Best() {
	return (
		<div id="best" className="flex items-center justify-between gap-[36px] px-[240px]">
			<div className="best-1 mt-[140px]">
				<h1>
					<span className="text-[#C99E71]">01</span> Best Coffee Flavour
				</h1>
				<img className="mt-[24px]" src="/image/best-1.png" alt="" />
			</div>
			<div className="best-1 mt-[140px]">
				<h1>
					<span className="text-[#C99E71]">02</span> Place to get lost
				</h1>
				<img className="mt-[24px]" src="/image/best-2.png" alt="" />
			</div>
			<div className="best-1 mt-[140px]">
				<h1>
					<span className="text-[#C99E71]">03</span> Proper roasting
				</h1>
				<img className="mt-[24px]" src="/image/best-3.png" alt="" />
			</div>
		</div>
	);
}
// Best

// New
function New() {
	return (
		<div id="new" className="flex items-center justify-between gap-[32px] px-[240px] mt-[140px]">
			<div className="new-1 flex flex-col items-center gap-[32px]">
				<img src="/image/new-1.png" alt="" />
				<img src="/image/new-2.png" alt="" />
			</div>
			<div>
				<img src="/image/new-3.png" alt="" />
			</div>
			<div className="new-text w-[550px] h-[560px] bg-[#1C1814] pl-[60px] pt-[120px]">
				<h5>Our history</h5>
				<h2>Create a br new story with us</h2>
				<p>
					mauris rhoncus in imperdiet placerat. vestibu emismd <br /> nisl suscirpit ligula volutpat, a feyguat urn maxmaus. <br /> cars massa nibhtincidunt. donec et nibh maximus, est <br /> eu,
					mattis nuce. preasent ut quam quis quam venen <br /> atis fringilla. morbi vastibulum id tells mmodo mattis. <br /> aliauam erat volutpal.
				</p>
			</div>
		</div>
	);
}
// New

// Pop
function Pop() {
	return (
		<div>
			<div>
				<div className="pop-text text-center mt-[140px]">
					<h5>Popular Product</h5>
					<h2>Coffee popular Product</h2>
				</div>

				<div id="pop" className="flex items-center justify-between gap-[32px] px-[240px] mt-[100px]">
					<div className="pop-1">
						<img src="/image/pop-1.png" alt="" />
						{/* <img className="mt-[36px] ml-[20px]" src="/image/Group 38.png" alt="" /> */}
						<h2 className="mt-[36px] ml-[20px]">brazil coffee gred</h2>
						<div className="pop-btn">
							<button className="mt-[36px]">Add to cart</button>
						</div>
					</div>
					<div className="pop-1">
						<img src="/image/pop-1.png" alt="" />
						<img className="mt-[36px] ml-[20px]" src="/image/Group 38.png" alt="" />
						<h2>brazil coffee gred</h2>
						<h4>
							Price - <span className="text-[#C99E71]">$320.00/</span> $358
						</h4>
					</div>
					<div className="pop-1">
						<img src="/image/pop-1.png" alt="" />
						<img className="mt-[36px] ml-[20px]" src="/image/Group 38.png" alt="" />
						<h2>brazil coffee gred</h2>
						<h4>
							Price - <span className="text-[#C99E71]">$320.00/</span> $358
						</h4>
					</div>
				</div>
			</div>

			<div className="btn text-center mt-[60px]">
				<button className="button2">View all product</button>
			</div>
		</div>
	);
}
// Pop

// Home
function Home() {
	return (
		<div id="home" className="w-[1170px] h-[530px] bg-[#1C1814] flex items-center justify-between px-[150px] ml-[220px] mt-[140px]">
			<div>
				<img src="/image/WDMCS.png" alt="" />
			</div>
			<div className="home-text">
				<h2>
					Coffee <br />
					machine, buy for home
				</h2>
				<p>
					mauris rhoncus in imperdiet placerat. vestibu emismd nisl suscirpit ligula <br />
					volutpat, a feyguat urn maxmaus. cars massa nibhtincidunt. donec et nib <br />
					maximus, est eu, mattis nuce. preasent ut quam quis quam venen atis fri <br />
					ngilla. morbi vastibulum id tells mmodo mattis. aliauam erat volutpal.
				</p>
				<button className="mt-[36px]">Discover now</button>
			</div>
		</div>
	);
}
// Home

// Menyu
function Menyu() {
	return (
		<div>
			<div className="menyu-tx text-center mt-[140px]">
				<h4>Menu</h4>
				<h2>Coffee popular menu</h2>
			</div>

			<div id="menyu" className="px-[240px] mt-[70px]">
				<div className="menyu-1 px-[24px] py-[24px]">
					<img src="/image/Bg.png" alt="" />
					<h3>Americano rosted gred</h3>
					<h4>$12:00</h4>
				</div>
				<div className="menyu-1 px-[24px] py-[24px]">
					<img src="/image/Bg.png" alt="" />
					<h3>Americano rosted gred</h3>
					<h4>$12:00</h4>
				</div>
				<div className="menyu-1 px-[24px] py-[24px]">
					<img src="/image/Bg.png" alt="" />
					<h3>Americano rosted gred</h3>
					<h4>$12:00</h4>
				</div>
				<div className="menyu-1 px-[24px] py-[24px]">
					<img src="/image/Bg.png" alt="" />
					<h3>Americano rosted gred</h3>
					<h4>$12:00</h4>
				</div>
				<div className="menyu-1 px-[24px] py-[24px]">
					<img src="/image/Bg.png" alt="" />
					<h3>Americano rosted gred</h3>
					<h4>$12:00</h4>
				</div>
				<div className="menyu-1 px-[24px] py-[24px]">
					<img src="/image/Bg.png" alt="" />
					<h3>Americano rosted gred</h3>
					<h4>$12:00</h4>
				</div>
				<div className="menyu-1 px-[24px] py-[24px]">
					<img src="/image/Bg.png" alt="" />
					<h3>Americano rosted gred</h3>
					<h4>$12:00</h4>
				</div>
				<div className="menyu-1 px-[24px] py-[24px]">
					<img src="/image/Bg.png" alt="" />
					<h3>Americano rosted gred</h3>
					<h4>$12:00</h4>
				</div>
			</div>
		</div>
	);
}

// Menyu

// Our
function Our() {
	return (
		<div>
			<div className="our-tx text-center mt-[140px]">
				<h4>Testimonial</h4>
				<h2>Says our customers</h2>
			</div>

			<div id="our" className="flex items-center justify-between gap-[32px] px-[200px] mt-[100px]">
				<div className="our-text flex items-start gap-[25px]">
					<div>
						<img src="/image/men.png" alt="" />
						<div className="mt-[50px]">
							<p>Product Designer</p>
							<h5 className="text-white">John Smith</h5>
						</div>
					</div>
					<div>
						<p>
							Education WP is a special build for effective <br /> education & Learning Management System <br /> site. Education WP is the next generation & <br /> one of the best education WordPress
							themes <br /> which all the strength of eLearning WP..
						</p>
					</div>
				</div>
				<div className="our-text flex items-start gap-[25px]">
					<div>
						<img src="/image/shi.png" alt="" />
						<div className="mt-[50px]">
							<p className="">Product Designer</p>
							<h5 className="text-white">Brett Lee</h5>
						</div>
					</div>
					<div>
						<p>
							Education WP is a special build for effective <br /> education & Learning Management System <br /> site. Education WP is the next generation & <br /> one of the best education WordPress
							themes <br /> which all the strength of eLearning WP..
						</p>
					</div>
				</div>
			</div>
		</div>
	);
}

// Our

// Table
function Table() {
	return (
		<div id="table" className="flex items-center justify-between gap-[32px] px-[140px] mt-[140px]">
			<div className="tab-img">
				<img src="/image/map.png" alt="" />
			</div>
			<div className="tab-text">
				<h4>Reservation</h4>
				<h2>Booking a table</h2>
				<form className="flex items-center flex-col">
					<input type="text" placeholder="Name" />
					<input type="text" placeholder="Phone" />
					<input type="text" placeholder="Date" />
					<button>Book Now</button>
				</form>
			</div>
		</div>
	);
}
// Table

// Late
function Late() {
	return (
		<>
			<div className="late-tx text-center mt-[140px]">
				<h4>Testimonial</h4>
				<h2>Our latest news</h2>
			</div>

			<div id="late" className="flex items-center justify-between gap-[32px] px-[200px] mt-[100px]">
				<div className="late-1">
					<img src="/image/late-1.png" alt="" />
					<div className="flex items-center justify-around mt-[20px]">
						<h5>
							<span className="text-[#C99E71]">By:</span> rasaline
						</h5>
						<h5>23.01.2021</h5>
					</div>
					<div className="px-[10px]">
						<h4>Ideal cocktails from barmen</h4>
						<h6>Read More</h6>
					</div>
				</div>
				<div className="late-1">
					<img src="/image/late-2.png" alt="" />
					<div className="flex items-center justify-around mt-[20px]">
						<h5>
							<span className="text-[#C99E71]">By:</span> rasaline
						</h5>
						<h5>23.01.2021</h5>
					</div>
					<div className="px-[10px]">
						<h4>Ideal cocktails from barmen</h4>
						<h6>Read More</h6>
					</div>
				</div>
				<div className="late-1">
					<img src="/image/late-3.png" alt="" />
					<div className="flex items-center justify-around mt-[20px]">
						<h5>
							<span className="text-[#C99E71]">By:</span> rasaline
						</h5>
						<h5>23.01.2021</h5>
					</div>
					<div className="px-[10px]">
						<h4>Ideal cocktails from barmen</h4>
						<h6>Read More</h6>
					</div>
				</div>
			</div>
		</>
	);
}

// Late

// Footer
function Footer() {
	return (
		<footer className="flex items-center justify-between gap-[32px] px-[140px] mt-[140px]">
			<img src="/image/nav-logo.png" alt="" />
			<div className="links-4 flex items-center gap-[48px]">
				<a href="#">Home</a>
				<a href="#">Menu</a>
				<a href="#">About</a>
				<a href="#">Pages</a>
				<a href="#">Shop</a>
				<a href="#">Blogs</a>
			</div>
			<div>
				<form className="flex items-center">
					<div className="inp flex items-center ">
						<input type="email" placeholder="Enter your email" />
						{/* <img src="/image/Group 35.png" alt="" /> */}
					</div>
				</form>
			</div>
		</footer>
	);
}
// Footer
export default function App() {
	return (
		<div>
			<Navbar />
			<Header />
			<Best />
			<New />
			<Pop />
			<Home />
			<Menyu />
			<Our />
			<Table />
			<Late />
			<Footer />
		</div>
	);
}
