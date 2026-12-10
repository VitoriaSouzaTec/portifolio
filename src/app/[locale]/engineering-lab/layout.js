import Footer from "@/components/footer";
import "./lab.css";

export default async function EngineeringLayout({ children, params }) {
  const { locale } = await params;
  return (
    <>
      {children}
      <Footer home={`/${locale}`} />
    </>
  );
}
