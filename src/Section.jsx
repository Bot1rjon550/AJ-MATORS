import React, { Fragment } from "react";

function Section() {
	return (
		<Fragment>
			<section className="grid grid-cols-3 gap-[40px] px-[96px] py-[80px] mt-[60px] w-[100%] container mx-auto">
				<img src="/image/img1.png" alt="" />
				<img src="/image/img2.png" alt="" />
				<img src="/image/img3.png" alt="" />
				<img className="mt-[-90px]" src="/image/img4.png" alt="" />
				<img src="/image/img5.png" alt="" />
				<img className="mt-[-90px]" src="/image/img6.png" alt="" />
				<img src="/image/img7.png" alt="" />
				<img src="/image/img8.png" alt="" />
				<img className="mt-[-90px]" src="/image/img9.png" alt="" />
			</section>
		</Fragment>
	);
}

export default Section;
