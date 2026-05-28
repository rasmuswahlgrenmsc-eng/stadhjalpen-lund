import { ViewTransition } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Process from "@/components/Process";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <ViewTransition name="page-main">
        <main className="flex-1">
          <Hero />
          <Services />
          <Process />
          <CtaBanner />
        </main>
      </ViewTransition>
      <Footer />
    </>
  );
}
