import TopBar from "./TopBar";
import Header from "./Header";
import Footer from "./Footer";

export default function Layout({ children }) {
  return (
    <>
      <TopBar />
      <Header />
      
      <main style={{ minHeight: "80vh" }}>
        {children}
      </main>
      
      <Footer />
    </>
  );
}
