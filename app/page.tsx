import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Breakfast from "@/components/Breakfast";
import Bowls from "@/components/Bowls";
import Story from "@/components/Story";
import Space from "@/components/Space";
import Reviews from "@/components/Reviews";
import Visit from "@/components/Visit";
import Reserve from "@/components/Reserve";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <main>
      <Nav />
      <Hero />
      <Breakfast />
      <Bowls />
      <Story />
      <Space />
      <Reviews />
      <Visit />
      <Reserve />
      <Footer />
    </main>
  );
}
