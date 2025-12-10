import { useState } from "react";
import "../src/index.css";

export default function Home() {
	const [value, setValue] = useState(0);

	const counter = () => {
		setValue(value + 1);
	};

	const counterMinus = () => {
		setValue(value - 1);
	};

	return (
		<div id="btns" className="flex items-center justify-center mt-[200px] gap-[100px]">
			<div className="flex items-center gap-[40px]">
				<button onClick={counterMinus} className="px-[80px] py-[10px] text-[20px] font-[900] bg-red-600 rounded-[20px] text-white cursor-pointer">
					-
				</button>

				<span className={`text-[40px] font-bold ${value >= 0 ? "text-green-600" : "text-red-600"}`}>{value}</span>

				<button onClick={counter} className="px-[80px] py-[10px] text-[20px] font-[900] bg-green-600 rounded-[20px] text-white cursor-pointer">
					+
				</button>
			</div>
		</div>
	);
}
