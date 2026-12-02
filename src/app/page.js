import HomeComponent from "@/components/home";
import Nav from "@/components/nav";
import AboutSection from "@/components/aboutMe";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import ProjectsSection from "@/components/portifolio";
import StackSection from "@/components/hardskills";
import LabSection from "@/components/lab";
import ServicosSection from "@/components/servicos";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <HomeComponent />
        <ProjectsSection />
        <AboutSection />
        <StackSection />
        <LabSection />
        <ServicosSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
