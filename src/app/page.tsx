import Navbar from "./components/Navbar";
import Hero from "./hero";
import Shopbycategory from "./shopbycategory";
import Medication from "./medication";
import Footer from "./components/footer";

export default function Home() {
  // this is homepage
  return (
    <main className="min-h-screen w-full ">
      <Navbar />
      <Hero/>
      <Shopbycategory/>
      <Medication/>
      <Footer/>
      
    </main>
  );
}
