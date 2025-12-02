import { useEffect, useState } from "react";
import { api } from "./services/api";
import Header from "./components/Header";
import Banner from "./components/Banner";
import About from "./components/About";
import Footer from "./components/Footer";

function App() {
  const [content, setContent] = useState<any>(null);

  useEffect(() => {
    api.get("/content").then(res => setContent(res.data)).catch(err => console.error(err));
  }, []);

  if (!content) return <p style={{padding:20}}>Loading...</p>;

  return (
    <div>
      <Header menu={content.header.menu} logo={content.header.logoText} />
      <Banner image={content.banner.image} />
      <About title={content.about.title} text={content.about.text} button={content.about.buttonText} />
      <Footer text={content.footer.copyright} />
    </div>
  );
}

export default App;
