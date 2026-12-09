import HomeComponent from "@/components/home";
import Nav from "@/components/nav";
import AboutSection from "@/components/aboutMe";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import ProjectsSection from "@/components/portifolio";
import StackSection from "@/components/hardskills";
import LabSection from "@/components/lab";
import ServicosSection from "@/components/servicos";

import { getPortfolio } from "@/data/content";
import { pageMetadata } from "@/data/metadata";
import { ui } from "@/data/interface";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  return pageMetadata((await params).locale);
}

export default async function Home({ params }) {
  const { locale } = await params;
  const t = ui[locale];
  if (!t) notFound();
  const { profile, projects, education, experience, languages, services } = getPortfolio(locale);
  return (
    <>
      <Nav locale={locale} availability={profile.availability} />
      <main>
        <HomeComponent profile={profile} t={t} />
        <ProjectsSection projects={projects} locale={locale} t={t} />
        <AboutSection profile={profile} education={education} experience={experience} languages={languages} locale={locale} t={t} />
        <StackSection t={t} />
        <LabSection projects={projects} t={t} />
        <ServicosSection services={services} t={t} />
        <Contact profile={profile} t={t} />
      </main>
      <Footer />
    </>
  );
}
