import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import OurCoffee from "@/components/OurCoffee";
import Menu from "@/components/Menu";
import TheSpace from "@/components/TheSpace";
import BrewBlog from "@/components/BrewBlog";
import VisitUs from "@/components/VisitUs";
import InstagramFeed from "@/components/InstagramFeed";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <OurCoffee />
      <Menu />
      <TheSpace />
      <BrewBlog />
      <VisitUs />
      <InstagramFeed />
      <Footer />
    </main>
  );
}
