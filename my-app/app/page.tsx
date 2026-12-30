import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import SignOutUser from "./src/components/signOutUser";
import hero from "../public/bgPhoto2.png";
import work1 from "../public/bgPhoto1.jpg";
import work2 from "../public/bgPhoto3.png";
import photo from "../public/2150639515.jpg";
import video from "../public/17039.jpg";
import marketing from "../public/2073.jpg";
import podcast from "../public/42297.jpg";
import broadcast from "../public/48384.jpg";
import c1 from "../public/image1.png";
import c2 from "../public/image2.png";
import c3 from "../public/image3.png";
import c4 from "../public/image4.png";
import c5 from "../public/image5.png";

const services: [string, string, string, StaticImageData][] = [
  ["Photography", "/photography", "Weddings, families, events and portraits.", photo],
  ["Videography", "/videography", "Films for events, brands and stories.", video],
  ["Digital marketing", "/digital-marketing", "Content and campaigns that reach your audience.", marketing],
  ["Podcast engineering", "/podcast-engineering", "Recording, editing and release of your show.", podcast],
  ["Broadcast integration", "/broadcast-integration", "Setup for live and streamed productions.", broadcast],
];
const nav = [["Services", "#services"], ["Work", "#work"], ["About", "#about"], ["Contact", "#contact"]];
const book = "/package-form";
const bookWhatsapp = "https://wa.me/13018511352";
const button = "inline-block bg-white px-6 py-3 font-semibold text-black hover:bg-neutral-300";
const section = "mx-auto max-w-6xl px-6 py-16";
const heading = "mb-8 text-3xl font-bold";

export default function Home() {
  return (
    <div className="bg-black text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="text-xl font-bold">FJ Films</a>
          <nav className="hidden gap-8 md:flex">
            {nav.map(([name, href]) => <a key={href} href={href} className="hover:text-neutral-400">{name}</a>)}
          </nav>
          <a href={book} className="bg-white px-4 py-2 text-sm font-semibold text-black">Book us</a>
        </div>
        <nav className="flex justify-center gap-6 pb-3 text-sm md:hidden">
          {nav.map(([name, href]) => <a key={href} href={href}>{name}</a>)}
        </nav>
      </header>

      <main id="top">
        <section className="relative flex h-[75vh] min-h-[420px] items-end">
          <Image src={hero} alt="Decorated event table set by candlelight" fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          <div className="relative mx-auto w-full max-w-6xl px-6 pb-12">
            <h1 className="max-w-2xl text-4xl font-bold md:text-6xl">Films and photos that get you seen</h1>
            <p className="mb-6 mt-4 max-w-xl text-lg">Photography, video, marketing, podcasts and broadcast from one team.</p>
            <a href={bookWhatsapp} className={button}>Book us on WhatsApp</a>
          </div>
        </section>

        <section id="services" className={`${section} scroll-mt-24`}>
          <h2 className={heading}>Services</h2>
          <div className="grid gap-4 md:grid-cols-6">
            {services.map(([name, href, line, image], i) => (
              <Link key={href} href={href} className={`group relative h-72 overflow-hidden ${i < 3 ? "md:col-span-2" : "md:col-span-3"}`}>
                <Image src={image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition duration-300 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                <div className="absolute bottom-0 p-5">
                  <h3 className="text-xl font-semibold">{name}</h3>
                  <p className="text-sm text-neutral-200">{line}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section id="work" className={`${section} scroll-mt-24`}>
          <h2 className={heading}>Featured work</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {[work1, hero, work2].map((image, i) => (
              <div key={i} className="relative h-72">
                <Image src={image} alt="Event table decoration" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
              </div>
            ))}
          </div>
        </section>

        <section className={section}>
          <h2 className={heading}>Worked with</h2>
          <div className="flex flex-wrap items-center justify-between gap-8">
            {[c1, c2, c3, c4, c5].map((logo, i) => <Image key={i} src={logo} alt={`Client logo ${i + 1}`} className="h-16 w-auto" />)}
          </div>
        </section>

        <section id="about" className={`${section} scroll-mt-24`}>
          <h2 className={heading}>About FJ Films</h2>
          <p className="max-w-2xl text-lg text-neutral-300">
            FJ Films is a production outfit helping businesses connect with their audiences through storytelling,
            media management and digital solutions.
          </p>
          <p className="mt-6 text-2xl font-bold">We create impact. We build influence. We amplify vision.</p>
        </section>

        <section id="contact" className="scroll-mt-24 border-y border-white/10 px-6 py-16 text-center">
          <h2 className="mb-6 text-3xl font-bold">Got a project?</h2>
          <a href={bookWhatsapp} className={button}>Chat on WhatsApp</a>
          <p className="mt-4"><a href="mailto:femi@thefjfilms.com" className="underline">femi@thefjfilms.com</a></p>
        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-neutral-400">
        <span>© FJ Films</span>
        <a href="https://instagram.com/fjfilmz">Instagram</a>
        <a href="/login">Staff login</a>
        <SignOutUser />
      </footer>
    </div>
  );
}
