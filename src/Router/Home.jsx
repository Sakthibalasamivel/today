import { Banner } from "../Pages/Banner";
import { Categaries } from "../Pages/Categaries";
import { Footer } from "../Pages/Footer";
import { Prime } from "../Pages/Prime";

import { Sale } from "../Pages/Sale";

export function Home() {
  return (
    <>
      <Banner/>
      <Sale />
      <Prime/>
      <Categaries />
    </>
  );
}
