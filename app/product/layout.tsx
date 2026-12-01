import Navbar from "../components/navbar";
import Footer from "../components/footer";
import "./product-preview.css";

export default function ProductLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="product-preview">
      <Navbar />
      <div className="product-shell" data-layout="drawn">
        {children}
        <Footer continuousBackground />
      </div>
    </div>
  );
}
