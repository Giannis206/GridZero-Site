import { BookingModal } from "./components/booking/BookingModal";
import { BookingSection } from "./components/booking/BookingSection";
import { MobileBookBar } from "./components/booking/MobileBookBar";
import { Footer } from "./components/layout/Footer";
import { Header } from "./components/layout/Header";
import { FunctionalTraining } from "./components/sections/FunctionalTraining";
import { Hero } from "./components/sections/Hero";
import { Pillars } from "./components/sections/Pillars";
import { Schedule } from "./components/sections/Schedule";
import { Trainers } from "./components/sections/Trainers";
import { BookingProvider } from "./context/BookingContext";

export default function App() {
  return (
    <BookingProvider>
      <a className="skip-link" href="#arxiki">
        Μετάβαση στο περιεχόμενο
      </a>
      <Header />
      <main className="pb-20 lg:pb-0">
        <Hero />
        <FunctionalTraining />
        <Pillars />
        <Schedule />
        <Trainers />
        <BookingSection />
      </main>
      <Footer />
      <MobileBookBar />
      <BookingModal />
    </BookingProvider>
  );
}
