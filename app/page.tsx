import { Navbar } from "./components/navbar";
import { Hero } from "./components/mainLayout/hero";
import { Clients } from "./components/mainLayout/clients";
import { PortfolioPreview } from "./components/mainLayout/portfolio-preview";
import { AiServices } from "./components/mainLayout/ai-services";
import { RagPipeline } from "./components/mainLayout/rag-pipeline";
import { Engagement } from "./components/mainLayout/engagement";
import { Pillars } from "./components/mainLayout/pillars";
import { TechBar } from "./components/mainLayout/techbar";
import { Testimonials } from "./components/mainLayout/testimonials";
import { BlogPreview } from "./components/mainLayout/blog-preview";
import { WebsiteDesignsPreview } from "./components/mainLayout/website-designs-preview";
import { Contact } from "./components/mainLayout/contact";
import { Footer } from "./components/mainLayout/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-pearl text-ink-950">
      <Navbar />
      <main>
        <Hero />
        <Clients />
        <PortfolioPreview />
        <AiServices />
        <RagPipeline />
        <Engagement />
        <Pillars />
        <TechBar />
        <Testimonials />
        <BlogPreview />
        <WebsiteDesignsPreview />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
