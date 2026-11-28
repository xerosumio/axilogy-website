import Navbar from "../components/navbar"
import Footer from "../components/footer"
import Starfield from "../components/starfield"

export default function ProductLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer background={<Starfield entryGlow />} />
    </>
  )
}

