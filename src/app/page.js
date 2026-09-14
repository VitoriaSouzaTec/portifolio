import HomeComponent from "@/components/home";
import Nav from "@/components/nav";
import AboutSection from "@/components/aboutMe";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import CarouselProjetos from "@/components/portifolio";
import ServicosSection from "@/components/servicos";

export default function Home() {
  return (
    <>
      <Nav />

      <main className="relative w-full">
        <HomeComponent />
        <AboutSection />
        <CarouselProjetos />
        <ServicosSection />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
