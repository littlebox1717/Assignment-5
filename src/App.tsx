import { Suspense } from "react";
import "./App.css";
import Navbar from "./Navbar";
import Banner from "./Banner";

import { Toaster } from "react-hot-toast";
import Technologies from "./Technologies";
import type { TechnologyType } from "./Type";

import Footer from './Footer'

const dataPromise = async (): Promise<TechnologyType[]> => {
  const res = await fetch("/data.json");
  const technologies = res.json();
  return technologies;
};

function App() {
  return (
    <>
      
        <Navbar />
        <Banner />
         <Suspense fallback={<div>Loading...</div>}>
        <Technologies dataPromise={dataPromise()} />
         </Suspense>
        <Footer />
     
      <Toaster />
    </>
  );
}

export default App;
