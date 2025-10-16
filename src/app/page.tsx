"use client";

import About from "@/components/home/About";
import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import DefaultLayout from "@/layout/DefaultLayout";
import Image from "next/image";

export default function Home() {
  return (
    <DefaultLayout>
      <div className="">
        <Hero />
        <About />
        <Services />
      </div>
    </DefaultLayout>
  );
}
