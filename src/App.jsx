import React from "react";
import { Routes, Route } from "react-router-dom";
import Dashboard from "./DashBoard";
import Box1 from "./Box1";
import Box2 from "./Box2";
import Box3 from "./Box3";
import Box4 from "./Box4";
import Box5 from "./Box5";
import Box6 from "./Box6";
import Box7 from "./Box7";
import Box9 from "./Box9";
import Box8 from "./Box8";
import Box10 from "./Box10";
import Box12 from "./Box12";
import Box13 from "./Box13";
import Box11 from "./Box11";
import Box14 from "./Box14";
import Box15 from "./Box15";
import Box16 from "./Box16";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/box1" element={<Box1/>} />
      <Route path="/box2" element={<Box2/>} />
      <Route path="/box3" element={<Box3/>} />
      <Route path="/box4" element={<Box4/>} />
      <Route path="/box5" element={<Box5/>} />
      <Route path="/box6" element={<Box6/>} />
      <Route path="/box7" element={<Box7/>} />
      <Route path="/box8" element={<Box8/>} />
      <Route path="/box9" element={<Box9/>} />
      <Route path="/box10" element={<Box10/>} />
      <Route path="/box11" element={<Box11/>} />
      <Route path="/box12" element={<Box12/>} />
      <Route path="/box13" element={<Box13/>} />
      <Route path="/box14" element={<Box14/>} />
      <Route path="/box15" element={<Box15/>} />
      <Route path="/box16" element={<Box16/>} />

    </Routes>
  );
}
