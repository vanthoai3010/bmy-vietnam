import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ReactNode } from "react";
import { PhoneNumber } from "../components/PhoneNumber";
import BackToTop from "../components/BackToTop";

interface LayoutProps {
  children: ReactNode;
}

const ClientLayout = ({ children }: LayoutProps) => {
  return (
    <div className="">
      {/* 🏠 Header */}
      <Navbar />

      {/* 📌 Nội dung chính */}
      <main className="">{children}</main>

      {/* 📌 Footer */}
      <Footer />
      <PhoneNumber />
      <BackToTop />
    </div>
  );
};

export default ClientLayout;
