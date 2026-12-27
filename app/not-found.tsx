import Link from "next/link";
import { HiArrowRight } from "react-icons/hi";
import { Navbar } from "./components/navbar";
import { Footer } from "./components/mainLayout/footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="min-h-[80vh] flex items-center justify-center bg-pearl text-ink-950 px-5 pt-28 pb-16">
        <div className="bleed-panel max-w-xl w-full p-10 md:p-14 text-center">
          <div className="font-display font-extrabold tracking-tighter leading-none text-[6rem] sm:text-[8rem] text-navy-900">
            404
          </div>
          <h1 className="font-display text-2xl md:text-3xl font-extrabold text-ink-950 mt-2 mb-3">
            Page not found
          </h1>
          <p className="text-ink-500 mb-8">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <Link href="/" className="btn-apricot">
            Back to Home <HiArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
