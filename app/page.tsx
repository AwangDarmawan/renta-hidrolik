
import Footer from "./components/layout/Footer";
import ProjectShowcase from "./components/Rental/ProjectShowcase";
import RentalCarousel from "./components/Rental/RentalCarousel";
import RentalShowcase from "./components/Rental/RentalShowcase";
import HeroShowcase from "./components/Tentang/HeroShowcase";






export default function Home() {
  return (
      <main>
      <HeroShowcase />
      <RentalCarousel/>
      <RentalShowcase/>
      <ProjectShowcase/>
      <Footer/>
    </main>
  );
}
