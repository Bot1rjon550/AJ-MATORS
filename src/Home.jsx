import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import React from "react";
import "./index.css";

function Button() {
	const navigate = useNavigate();

	const handClick = () => {
		navigate("/Detail");
	};

	return <button onClick={handClick}>Add</button>;
}

export default function Home() {
	return (
		<div>
			<Button />
		</div>
	);
}
