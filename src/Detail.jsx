import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import IMask from "imask";

import React from "react";
import "./index.css";

export default function Detail() {
	const phoneInput = useRef();
	useEffect(() => {
		IMask(phoneInput.current, {
			mask: "+{998} 00(000)-00-00",
		});
	}, []);

	const navigate = useNavigate();

	const handClick55 = () => {
		navigate("/Job");
	};

	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [surname, setSurname] = useState("");
	const [job, setJob] = useState("");
	const [phone, setPhone] = useState("");

	const handleCrateAccount = () => {
		const user = { name, email, surname, job, phone };
		localStorage.setItem(user, JSON.stringify(user));
	};

	const handleDelete = () => {
		localStorage.clear();
	};

	return (
		<div id="detail" className="w-[500px] h-[600px] bg-slate-500 m-auto px-[120px] pt-[100px] mt-[100px] rounded-l-[20px]">
			<div>
				<h1 className="text-[20px] font-[800] text-[white] ml-[40px] mt-[-50px]">ADD USER</h1>
				<form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-4 mt-[20px]">
					<div className="">
						<input type="text" name="text" className="input" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
					</div>
					<div>
						<input type="text" name="text" className="input" placeholder="Surname" value={surname} onChange={(e) => setSurname(e.target.value)} />
					</div>
					<div>
						<input type="text" name="text" className="input" placeholder="Job" value={job} onChange={(e) => setJob(e.target.value)} />
					</div>
					<div>
						<input ref={phoneInput} type="text" name="phone" className="input" placeholder="iPone" value={phone} onChange={(e) => setPhone(e.target.value)} />
					</div>
					<div>
						<input type="text" name="email" className="input" placeholder="email" value={email} onChange={(e) => setEmail(e.target.value)} />
					</div>
					<div className="flex items-center gap-[90px]">
						<h4 className="text-[20px] font-[800] text-[white] cursor-pointer" onClick={handleCrateAccount}>
							ADD
						</h4>

						<h4 className="text-[20px] font-[800] text-[red] cursor-pointer" onClick={handleDelete}>
							Delete
						</h4>
					</div>
					<button onClick={handClick55} className="ml-[-50px]">
						Save
					</button>
				</form>
			</div>
		</div>
	);
}
