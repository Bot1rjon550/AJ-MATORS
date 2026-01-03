import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import TextType from "./TextType";
import Cars from "./Cars";
import Detail from "./Detail";
import About2 from "./About2";
import Gallery2 from "./Gallery2";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
	<React.StrictMode>
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/TextType" element={<TextType />} />
				<Route path="/Cars" element={<Cars />} />
				<Route path="/Detail" element={<Detail />} />
				<Route path="/About2" element={<About2 />} />
				<Route path="/Gallery2" element={<Gallery2 />} />

			</Routes>
		</BrowserRouter>
	</React.StrictMode>
);
