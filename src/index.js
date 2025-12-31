import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import TextType from "./TextType";
import Detail from "./Detail";
import Job from "./Job";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
	<React.StrictMode>
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/TextType" element={<TextType />} />
				<Route path="/Detail" element={<Detail />} />
				<Route path="/Job" element={<Job />} />
			</Routes>
		</BrowserRouter>
	</React.StrictMode>
);
