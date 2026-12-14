import { HeaderBar } from "@/components/HeaderBar";
import { Footer } from "@/sections/Footer";
import agency from "@/content/Agency.json";
import navigation from "@/content/Navigation.json";

export const metadata = { title: "Page not found | Ziggloom" };

export default function NotFound() {
  return (
    <>
      <HeaderBar nav={navigation} site={agency} />
      <main className="zg-paper zg-index flex-1" id="main">
        <div className="zg-index-head">
          <h1>
            Page not found<span>.</span>
          </h1>
        </div>
        <div className="zg-actions">
          <a href="/" className="zg-pill">
            Go home
          </a>
          <a href="/portfolio/" className="zg-link">
            View projects
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
