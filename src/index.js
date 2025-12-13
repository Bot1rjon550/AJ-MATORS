import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import "aos/dist/aos.css";
import TextType from "./TextType";
import reportWebVitals from "./reportWebVitals";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Game from "./tic_tac_toe";
import Navbar from "./Navbar";
import Header from "./Header";
import Cards from "./Cards";
import Section from "./Section";
import Login from "./Login";
import Footer from "./Footer";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
	<React.StrictMode>
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/game" element={<Game />} />
				<Route path="/text" element={<TextType />} />
				<Route path="/navbar" element={<Navbar />} />
				<Route path="/header" element={<Header />} />
				<Route path="/cards" element={<Cards />} />
				<Route path="/section" element={<Section />} />
				<Route path="/login" element={<Login />} />
				<Route path="/footer" element={<Footer />} />
			</Routes>
		</BrowserRouter>
	</React.StrictMode>
);

reportWebVitals();
