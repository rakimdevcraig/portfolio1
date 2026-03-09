import Layout from "./components/Layout";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Layout>
        <Header />
        <Hero />
        <Projects />
        <Contact />
        <Footer />
      </Layout>
    </>
  );
}

export default App;
