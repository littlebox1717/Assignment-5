import { Suspense } from "react";
import "./App.css";
import Navbar from "./Navbar";
import Banner from "./Banner";

import { Toaster } from "react-hot-toast";
import Technologies from "./Technologies";
import type { TechnologyType } from "./Type";

// import Footer from './Footer'

const dataPromise = async (): Promise<TechnologyType[]> => {
  const res = await fetch("/data.json");
  const technologies = res.json();
  return technologies;
};

function App() {
  return (
    <>
      <Suspense fallback={<div>Loading...</div>}>
        <Navbar />
        <Banner />
        <Technologies dataPromise={dataPromise()} />
        {/* <Footer /> */}
      </Suspense>
      <Toaster />
    </>
  );
}

export default App;
