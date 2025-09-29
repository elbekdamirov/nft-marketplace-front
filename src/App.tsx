import { memo } from "react";
import Header from "./components/header/Header";
import Hero from "./components/hero/Hero";
import Collection from "./components/collection/Collection";
import Creators from "./components/creators/Creators";

const App = () => {
  return (
    <div>
      <Header />
      <main className="bg-[#2B2B2B]">
        <Hero />
        <Collection />
        <Creators />
      </main>
    </div>
  );
};

export default memo(App);
