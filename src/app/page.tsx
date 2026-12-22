import { Footer } from "@/components/sites/ayush/footer";
import { Hero } from "@/components/sites/ayush/hero";
import { Marquee } from "@/components/sites/ayush/marquee";
import { Nav } from "@/components/sites/ayush/nav";
import { Experience, FeaturedWork, Journal, Services, Statement } from "@/components/sites/ayush/sections";

// Ayush Chowdhury's portfolio, built on a layout cloned from https://novak.framer.ai/.
export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex w-full flex-col items-center">
        <Hero />
        <Marquee />
        <Statement />
        <FeaturedWork />
        <Services />
        <Experience />
        <Journal />
      </main>
      <Footer />
    </>
  );
}
