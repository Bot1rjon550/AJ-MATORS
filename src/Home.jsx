import React from "react";
import "../src/index.css";

// Navbar
function Navbar() {
	return (
		<nav className="flex justify-between items-center px-[50px] py-[34px] container mx-auto">
			<img src="/image/nav-logo.png" alt="" />
			<div className="links flex gap-[40px] text-white items-center">
				<a href="#">Marketplace</a>
				<a href="#">Rankings</a>
				<a href="#">Connect a wallet</a>
				<button className="px-[62px] py-[20px] bg-[#A259FF] border-none rounded-[20px] text-[16px] font-[600] font-['Work Sans']">Sign Up</button>
			</div>
		</nav>
	);
}
// Navbar

// Header
function Header() {
	return (
		<div>
			<header className="flex justify-between items-center px-[115px] mt-[80px]  container mx-auto">
				<div className="hea-text">
					<h1>
						Discover <br />
						Digital Art & <br />
						Collect NFTs
					</h1>

					<p>
						NFT marketplace UI created with Anima for <br />
						Figma. Collect, buy and sell art from more <br />
						than 20k NFT artists.
					</p>

					<button className="px-[62px] py-[20px] mt-[30px] bg-[#A259FF] border-none rounded-[20px] text-[16px] font-[600] font-['Work Sans'] text-white">Get Started</button>

					<div className="men flex gap-[40px] mt-[30px]">
						<div>
							<h4 className="text-[28px] font-[700] text-white font-['Space Mono']">240k+</h4>
							<p>Total Sale</p>
						</div>
						<div>
							<h4 className="text-[28px] font-[700] text-white font-['Space Mono']">100k+</h4>
							<p>Auctions</p>
						</div>
						<div>
							<h4 className="text-[28px] font-[700] text-white font-['Space Mono']">200k+</h4>
							<p>Artists</p>
						</div>
					</div>
				</div>

				<div className="hea-img w-[500px] h-[500px]">
					<img className="" src="/image/div.gif"></img>
				</div>
			</header>

			<div className="mt-[100px] px-[115px]">
				<h2 className="text-[38px] font-[600] text-white">Trending Collection</h2>
				<p className="text-white text-[20px] mt-[10px]">Checkout our weekly updated trending collection.</p>
			</div>
		</div>
	);
}

// Header

// Cards
function Cards() {
	return (
		<div>
			<div id="cards" className="flex items-center justify-between mt-[60px] px-[115px] container mx-auto">
				<div className="card1">
					<img src="/image/card1.png" alt="" />

					<div className="flex items-center gap-[15px] mt-[15px]">
						<img src="/image/sec1.png" alt="" />
						<img src="/image/sec2.png" alt="" />
						<button className="w-[100px] h-[100px] bg-[#A259FF] border-none rounded-[20px] text-[22px] font-[700] font-['Space Mono'] text-white">1025+</button>
					</div>

					<h3 className='text-[22px] mt-[15px] font-[600] font-["Work Sans"] text-white'>DSGN Animals</h3>
					<p className='text-[16px] font-[400] mt-[10px] font-["Work Sans"] text-white'>MrFox</p>
				</div>

				<div className="card1">
					<img src="/image/card2.png" alt="" />

					<div className="flex items-center gap-[15px] mt-[15px]">
						<img src="/image/sec-3.png" alt="" />
						<img src="/image/sec4.png" alt="" />
						<button className="w-[100px] h-[100px] bg-[#A259FF] border-none rounded-[20px] text-[22px] font-[700] font-['Space Mono'] text-white">1025+</button>
					</div>

					<h3 className='text-[22px] mt-[15px] font-[600] font-["Work Sans"] text-white'>Magic Mushrooms</h3>
					<p className='text-[16px] font-[400] mt-[10px] font-["Work Sans"] text-white'>Shroomie</p>
				</div>

				<div className="card1">
					<img src="/image/card3.png" alt="" />

					<div className="flex items-center gap-[15px] mt-[15px]">
						<img src="/image/sec-5.png" alt="" />
						<img src="/image/sec6.png" alt="" />
						<button className="w-[100px] h-[100px] bg-[#A259FF] border-none rounded-[20px] text-[22px] font-[700] font-['Space Mono'] text-white">1025+</button>
					</div>

					<h3 className='text-[22px] mt-[15px] font-[600] font-["Work Sans"] text-white'>Disco Machines</h3>
					<p className='text-[16px] font-[400] mt-[10px] font-["Work Sans"] text-white'>BeKind2Robots</p>
				</div>
			</div>

			<div id="top" className="flex justify-between items-center px-[115px] mt-[100px] container mx-auto">
				<div className="top-text">
					<h2 className="text-[38px] font-[600] text-white">Top creators</h2>
					<p className="text-white text-[20px] mt-[10px]">Checkout our weekly updated trending collection.</p>
				</div>

				<div className="top-btn">
					<button className="px-[82px] py-[20px] bg-none border border-[#A259FF] rounded-[20px] text-[16px] font-[600] font-['Work Sans'] text-white">View All</button>
				</div>
			</div>
		</div>
	);
}

// Cards

// MrCards
function MrCards() {
	return (
		<div id="mrcards" className="grid grid-cols-4 gap-[30px] px-[115px] mt-[40px] mb-[100px] container mx-auto">
			<div className="mrcard1 w-[240px] h-[238px] bg-[#3B3B3B] border-none rounded-[20px] flex flex-col justify-center items-center gap-[15px]">
				<img src="/image/shi.png" alt="" />
				<h4 className="text-[22px] font-[600] font-['Work Sans'] text-white">Keepitreal</h4>
				<p className="text-[16px] font-[400] font-['Work Sans'] text-[#858584]">
					Total Sales:
					<span className="text-white">34.53 ETH</span>
				</p>
			</div>

			<div className="mrcard1 w-[240px] h-[238px] bg-[#3B3B3B] border-none rounded-[20px] flex flex-col justify-center items-center gap-[15px]">
				<img src="/image/as2.png" alt="" />
				<h4 className="text-[22px] font-[600] font-['Work Sans'] text-white">DigiLab</h4>
				<p className="text-[16px] font-[400] font-['Work Sans'] text-[#858584]">
					Total Sales:
					<span className="text-white">34.53 ETH</span>
				</p>
			</div>

			<div className="mrcard1 w-[240px] h-[238px] bg-[#3B3B3B] border-none rounded-[20px] flex flex-col justify-center items-center gap-[15px]">
				<img src="/image/as3.png" alt="" />
				<h4 className="text-[22px] font-[600] font-['Work Sans'] text-white">GravityOne</h4>
				<p className="text-[16px] font-[400] font-['Work Sans'] text-[#858584]">
					Total Sales:
					<span className="text-white">34.53 ETH</span>
				</p>
			</div>

			<div className="mrcard1 w-[240px] h-[238px] bg-[#3B3B3B] border-none rounded-[20px] flex flex-col justify-center items-center gap-[15px]">
				<img src="/image/as4.png" alt="" />
				<h4 className="text-[22px] font-[600] font-['Work Sans'] text-white">Juanie</h4>
				<p className="text-[16px] font-[400] font-['Work Sans'] text-[#858584]">
					Total Sales:
					<span className="text-white">34.53 ETH</span>
				</p>
			</div>

			<div className="mrcard1 w-[240px] h-[238px] bg-[#3B3B3B] border-none rounded-[20px] flex flex-col justify-center items-center gap-[15px]">
				<img src="/image/as5.png" alt="" />
				<h4 className="text-[22px] font-[600] font-['Work Sans'] text-white">BlueWhale</h4>
				<p className="text-[16px] font-[400] font-['Work Sans'] text-[#858584]">
					Total Sales:
					<span className="text-white">34.53 ETH</span>
				</p>
			</div>

			<div className="mrcard1 w-[240px] h-[238px] bg-[#3B3B3B] border-none rounded-[20px] flex flex-col justify-center items-center gap-[15px]">
				<img src="/image/as6.png" alt="" />
				<h4 className="text-[22px] font-[600] font-['Work Sans'] text-white">Mr Fox</h4>
				<p className="text-[16px] font-[400] font-['Work Sans'] text-[#858584]">
					Total Sales:
					<span className="text-white">34.53 ETH</span>
				</p>
			</div>

			<div className="mrcard1 w-[240px] h-[238px] bg-[#3B3B3B] border-none rounded-[20px] flex flex-col justify-center items-center gap-[15px]">
				<img src="/image/ass7.png" alt="" />
				<h4 className="text-[22px] font-[600] font-['Work Sans'] text-white">Shroomie</h4>
				<p className="text-[16px] font-[400] font-['Work Sans'] text-[#858584]">
					Total Sales:
					<span className="text-white">34.53 ETH</span>
				</p>
			</div>

			<div className="mrcard1 w-[240px] h-[238px] bg-[#3B3B3B] border-none rounded-[20px] flex flex-col justify-center items-center gap-[15px]">
				<img src="/image/as8.png" alt="" />
				<h4 className="text-[22px] font-[600] font-['Work Sans'] text-white">Robotica</h4>
				<p className="text-[16px] font-[400] font-['Work Sans'] text-[#858584]">
					Total Sales:
					<span className="text-white">34.53 ETH</span>
				</p>
			</div>

			<div className="mrcard1 w-[240px] h-[238px] bg-[#3B3B3B] border-none rounded-[20px] flex flex-col justify-center items-center gap-[15px]">
				<img src="/image/as9.png" alt="" />
				<h4 className="text-[22px] font-[600] font-['Work Sans'] text-white">RustyRobot</h4>
				<p className="text-[16px] font-[400] font-['Work Sans'] text-[#858584]">
					Total Sales:
					<span className="text-white">34.53 ETH</span>
				</p>
			</div>

			<div className="mrcard1 w-[240px] h-[238px] bg-[#3B3B3B] border-none rounded-[20px] flex flex-col justify-center items-center gap-[15px]">
				<img src="/image/as10.png" alt="" />
				<h4 className="text-[22px] font-[600] font-['Work Sans'] text-white">RustyRobot</h4>
				<p className="text-[16px] font-[400] font-['Work Sans'] text-[#858584]">
					Total Sales:
					<span className="text-white">34.53 ETH</span>
				</p>
			</div>

			<div className="mrcard1 w-[240px] h-[238px] bg-[#3B3B3B] border-none rounded-[20px] flex flex-col justify-center items-center gap-[15px]">
				<img src="/image/as11.png" alt="" />
				<h4 className="text-[22px] font-[600] font-['Work Sans'] text-white">Dotgu</h4>
				<p className="text-[16px] font-[400] font-['Work Sans'] text-[#858584]">
					Total Sales:
					<span className="text-white">34.53 ETH</span>
				</p>
			</div>

			<div className="mrcard1 w-[240px] h-[238px] bg-[#3B3B3B] border-none rounded-[20px] flex flex-col justify-center items-center gap-[15px]">
				<img src="/image/as12.png" alt="" />
				<h4 className="text-[22px] font-[600] font-['Work Sans'] text-white">Ghiblier</h4>
				<p className="text-[16px] font-[400] font-['Work Sans'] text-[#858584]">
					Total Sales:
					<span className="text-white">34.53 ETH</span>
				</p>
			</div>
		</div>
	);
}
// MrCards

// Art
function Art() {
	return (
		<div id="art" className="grid grid-cols-4 gap-[30px] px-[115px] mb-[100px] mt-[100px] container mx-auto">
			<div className="art1 w-[240px] h-[316px] bg-[#3B3B3B] rounded-[20px]">
				<img className="rounded-t-[20px] w-[240px] h-[240px]" src="/image/911.jpg" alt="" />
				<h3 className="text-[22px] font-[600] font-['Work Sans'] text-white px-[30px] mt-[20px]">Art</h3>
			</div>

			<div className="art1 w-[240px] h-[316px] bg-[#3B3B3B] rounded-[20px]">
				<img className="rounded-t-[20px] w-[240px] h-[240px]" src="/image/banan.jpg" alt="" />
				<h3 className="text-[22px] font-[600] font-['Work Sans'] text-white px-[30px] mt-[20px]">CLS 63</h3>
			</div>

			<div className="art1 w-[240px] h-[316px] bg-[#3B3B3B] rounded-[20px]">
				<img className="rounded-t-[20px] w-[240px] h-[240px]" src="/image/music.jpg" alt="" />
				<h3 className="text-[22px] font-[600] font-['Work Sans'] text-white px-[30px] mt-[20px]">Art</h3>
			</div>

			<div className="art1 w-[240px] h-[316px] bg-[#3B3B3B] rounded-[20px]">
				<img className="rounded-t-[20px] w-[240px] h-[240px]" src="/image/911.jpg" alt="" />
				<h3 className="text-[22px] font-[600] font-['Work Sans'] text-white px-[30px] mt-[20px]">Art</h3>
			</div>

			<div className="art1 w-[240px] h-[316px] bg-[#3B3B3B] rounded-[20px]">
				<img className="rounded-t-[20px] w-[240px] h-[240px]" src="/image/911.jpg" alt="" />
				<h3 className="text-[22px] font-[600] font-['Work Sans'] text-white px-[30px] mt-[20px]">Art</h3>
			</div>

			<div className="art1 w-[240px] h-[316px] bg-[#3B3B3B] rounded-[20px]">
				<img className="rounded-t-[20px] w-[240px] h-[240px]" src="/image/911.jpg" alt="" />
				<h3 className="text-[22px] font-[600] font-['Work Sans'] text-white px-[30px] mt-[20px]">Art</h3>
			</div>

			<div className="art1 w-[240px] h-[316px] bg-[#3B3B3B] rounded-[20px]">
				<img className="rounded-t-[20px] w-[240px] h-[240px]" src="/image/911.jpg" alt="" />
				<h3 className="text-[22px] font-[600] font-['Work Sans'] text-white px-[30px] mt-[20px]">Art</h3>
			</div>

			<div className="art1 w-[240px] h-[316px] bg-[#3B3B3B] rounded-[20px]">
				<img className="rounded-t-[20px] w-[240px] h-[240px]" src="/image/virtual.jpg" alt="" />
				<h3 className="text-[22px] font-[600] font-['Work Sans'] text-white px-[30px] mt-[20px]">Virtual Worlds</h3>
			</div>
		</div>
	);
}
// Art
// More
function More() {
	return (
		<div>
			<div id="top" className="flex justify-between items-center px-[115px] mt-[100px] container mx-auto">
				<div className="top-text">
					<h2 className="text-[38px] font-[600] text-white">Top creators</h2>
					<p className="text-white text-[20px] mt-[10px]">Checkout our weekly updated trending collection.</p>
				</div>

				<div className="top-btn">
					<button className="px-[82px] py-[20px] bg-none border border-[#A259FF] rounded-[20px] text-[16px] font-[600] font-['Work Sans'] text-white">See All</button>
				</div>
			</div>

			<div id="more" className="flex justify-between items-center px-[115px] mt-[60px]">
				<div className="more1 w-[330px] h-[469px] bg-[#3B3B3B] rounded-[20px]">
					<img src="/image/2222.png" alt="" />
					<div className="px-[20px]">
						<h2 className="text-[22px] font-[600] font-['Work Sans'] text-white mt-[20px]">Distant Galaxy</h2>
						<p className="text-[16px] font-[400] font-['Work Sans'] text-white mt-[5px]">MoonDancer</p>

						<div className="flex justify-between mt-[20px]">
							<div>
								<h5 className="text-[12px] font-[400] font-['Work Sans'] text-[#858584] mt-[25px]">Price</h5>
								<p className="text-white font-[400] font-['Space Mono']">1.63 ETH</p>
							</div>

							<div>
								<h5 className="text-[12px] font-[400] font-['Work Sans'] text-[#858584] mt-[25px]">Price</h5>
								<p className="text-white font-[400] font-['Space Mono']">1.63 ETH</p>
							</div>
						</div>
					</div>
				</div>

				<div className="more1 w-[330px] h-[469px] bg-[#3B3B3B] rounded-[20px]">
					<img src="/image/3333.png" alt="" />
					<div className="px-[20px]">
						<h2 className="text-[22px] font-[600] font-['Work Sans'] text-white mt-[20px]">Life On Edena</h2>
						<p className="text-[16px] font-[400] font-['Work Sans'] text-white mt-[5px]">NebulaKid</p>

						<div className="flex justify-between mt-[20px]">
							<div>
								<h5 className="text-[12px] font-[400] font-['Work Sans'] text-[#858584] mt-[25px]">Price</h5>
								<p className="text-white font-[400] font-['Space Mono']">1.63 ETH</p>
							</div>

							<div>
								<h5 className="text-[12px] font-[400] font-['Work Sans'] text-[#858584] mt-[25px]">Price</h5>
								<p className="text-white font-[400] font-['Space Mono']">1.63 ETH</p>
							</div>
						</div>
					</div>
				</div>

				<div className="more1 w-[330px] h-[469px] bg-[#3B3B3B] rounded-[20px]">
					<img src="/image/4444.png" alt="" />
					<div className="px-[20px]">
						<h2 className="text-[22px] font-[600] font-['Work Sans'] text-white mt-[20px]">AstroFiction</h2>
						<p className="text-[16px] font-[400] font-['Work Sans'] text-white mt-[5px]">Spaceone</p>

						<div className="flex justify-between mt-[20px]">
							<div>
								<h5 className="text-[12px] font-[400] font-['Work Sans'] text-[#858584] mt-[25px]">Price</h5>
								<p className="text-white font-[400] font-['Space Mono']">1.63 ETH</p>
							</div>

							<div>
								<h5 className="text-[12px] font-[400] font-['Work Sans'] text-[#858584] mt-[25px]">Price</h5>
								<p className="text-white font-[400] font-['Space Mono']">1.63 ETH</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

// More

// section
function Section() {
	return (
		<section className="mt-[100px] container mx-auto px-[115px]">
			<img className="w-[100%] h-[640px]" src="/image/NFT Highlight.png" alt="" />
		</section>
	);
}

// section

// More2
function More2() {
	return (
		<div>
			<div id="top" className="flex justify-between items-center px-[115px] mt-[100px] container mx-auto">
				<div className="top-text">
					<h2 className="text-[38px] font-[600] text-white">Top creators</h2>
					<p className="text-white text-[20px] mt-[10px]">Checkout our weekly updated trending collection.</p>
				</div>

				<div className="top-btn">
					<button className="px-[82px] py-[20px] bg-none border border-[#A259FF] rounded-[20px] text-[16px] font-[600] font-['Work Sans'] text-white">See All</button>
				</div>
			</div>

			<div id="more" className="flex justify-between items-center px-[115px] mt-[60px] container mx-auto">
				<div className="more1 w-[330px] h-[440px] bg-[#3B3B3B] rounded-[20px] flex flex-col justify-center items-center ">
					<img src="/image/icon.png" alt="" />
					<div>
						<h3 className="text-[22px] font-[600] font-['Work Sans'] text-white mt-[20px] text-center">Setup Your wallet</h3>
						<p className="text-[16px] font-[400] font-['Work Sans'] text-white mt-[5px] px-[20px]">
							Set up your wallet of choice. <br /> Connect it to the Animarket by <br /> clicking the wallet icon in the top <br /> right corner.
						</p>
					</div>
				</div>

				<div className="more1 w-[330px] h-[440px] bg-[#3B3B3B] rounded-[20px] flex flex-col justify-center items-center ">
					<img src="/image/icon.png" alt="" />
					<div>
						<h3 className="text-[22px] font-[600] font-['Work Sans'] text-white mt-[20px] text-center">Setup Your wallet</h3>
						<p className="text-[16px] font-[400] font-['Work Sans'] text-white mt-[5px] px-[20px]">
							Set up your wallet of choice. <br /> Connect it to the Animarket by <br /> clicking the wallet icon in the top <br /> right corner.
						</p>
					</div>
				</div>

				<div className="more1 w-[330px] h-[440px] bg-[#3B3B3B] rounded-[20px] flex flex-col justify-center items-center ">
					<img src="/image/icon.png" alt="" />
					<div>
						<h3 className="text-[22px] font-[600] font-['Work Sans'] text-white mt-[20px] text-center">Setup Your wallet</h3>
						<p className="text-[16px] font-[400] font-['Work Sans'] text-white mt-[5px] px-[20px]">
							Set up your wallet of choice. <br /> Connect it to the Animarket by <br /> clicking the wallet icon in the top <br /> right corner.
						</p>
					</div>
				</div>
			</div>
		</div>
	);
}

// More2

// Join
function Join() {
	return (
		<div id="join" className="container mx-auto">
			<div className="join-img">
				<img src="/image/join-img.png" alt="" />
			</div>
			<div className="join-te">
				<h1 className="text-[38px] font-[600] text-white">
					Join our weekly <br /> digest
				</h1>
				<p className="text-[20px] font-[400] text-white mt-[10px]">
					Get exclusive promotions & updates <br /> straight to your inbox.
				</p>
				<form>
					<input type="email" placeholder="Enter your email here" />
				</form>
			</div>
		</div>
	);
}
// Join

// footer
function Footer() {
	return (
		<footer className="w-[100%] h-[334px] bg-[#3B3B3B] mt-[80px] flex justify-between items-center px-[115px] py-[50px] container mx-auto">
			<div className="fr-text1">
				<img src="/image/nav-logo.png" alt="" />
				<p className="text-[16px] font-[400] font-['Work Sans'] text-white mt-[20px]">
					NFT marketplace UI created <br /> with Anima for Figma.
				</p>
				<div className="fr-img flex gap-[20px] mt-[20px]">
					<img src="/image/diskorid.png" alt="" />
					<img src="/image/diskorid.png" alt="" />
					<img src="/image/diskorid.png" alt="" />
					<img src="/image/diskorid.png" alt="" />
				</div>
			</div>
			<div className="fr-text2">
				<h4 className="text-[20px] font-[600] font-['Work Sans'] text-white">Explore</h4>
				<p>
					Marketplace <br />
					Rankings <br />
					Connect a wallet
				</p>
			</div>
			<div className="fr-text3">
				<h4>Join our weekly digest</h4>
				<p>
					Get exclusive promotions & updates <br /> straight to your inbox.
				</p>
				<form>
					<input type="email" placeholder="Enter your email here" />
				</form>
			</div>
		</footer>
	);
}
// footer

function App() {
	return (
		<div>
			<Navbar />
			<Header />
			<Cards />
			<MrCards />
			<Art />
			<More />
			<Section />
			<More2 />
			<Join />
			<Footer />
		</div>
	);
}

export default App;
