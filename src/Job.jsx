import React, { useState, useRef, useEffect } from "react";

import "./index.css";
import IMask from "imask";
import Detail from "./Detail";

export default function Job() {
	const phoneInput2 = useRef();
	useEffect(() => {
		IMask(phoneInput2.current, {
			mask: "+{998} 00(000)-00-00",
		});
	}, []);

	const [name, setName] = useState("");
	const [job, setJob] = useState("");
	const [phone, setPhone] = useState("");
	const [detaill, setDetaill] = useState("");

	const handleCrateAccount2 = () => {
		const user = { name, job, phone };
		localStorage.setItem(user, JSON.stringify(user));
	};

	const handleDelete = () => {
		localStorage.clear();
	};

	return (
		<div id="user" className="w-[600px] h-[500px] mx-[500px] mt-[120px]">
			<div id="user2" className="flex items-center gap-[50px] ">
				<div className="user-1 px-[40px] py-[40px]">
					<img className="w-[200px] h-[200px] rounded-[10px]" src="/image/b.jpg" alt="" />
				</div>
				<div className="user-2">
					<form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-4 mt-[20px]">
						<div className="">
							<input type="text" name="text" className="input" placeholder="F.I.O" value={name} onChange={(e) => setName(e.target.value)} />
						</div>
						<div>
							<input type="text" name="text" className="input" placeholder="Job" value={job} onChange={(e) => setJob(e.target.value)} />
						</div>
						<div>
							<input ref={phoneInput2} type="text" name="phone" className="input" placeholder="iPone" value={phone} onChange={(e) => setPhone(e.target.value)} />
						</div>
					</form>
				</div>
			</div>
			<div className="inp-1 px-6">
				<input type="text" name="text" className="input" placeholder="Detail" value={detaill} onChange={(e) => setDetaill(e.target.value)} />
			</div>

			<div className="flex items-center justify-around mt-[20px]">
				<h4 className="text-[20px] font-[800] text-[blue] cursor-pointer" onClick={handleCrateAccount2}>
					ADD
				</h4>

				<h4 className="text-[20px] font-[800] text-[red] cursor-pointer" onClick={handleDelete}>
					Delete
				</h4>
			</div>
		</div>
	);
}
