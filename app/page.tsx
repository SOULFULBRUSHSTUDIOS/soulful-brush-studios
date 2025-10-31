"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Instagram, Facebook, Mail, Palette, Image as ImageIcon } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

type Product = {
  id: string;
  title: string;
  price: string;
  image: string;
  alt: string;
  source: "Shopify" | "Printify";
  externalLink: string;
  tags?: string[];
};

const BRAND = {
  name: "Soulful Brush Studios",
  tagline: "Art that feels like home.",
  email: "hello@soulfulbrushstudios.com",
  instagram: "https://instagram.com/",
  facebook: "https://facebook.com/",
  shopifyUrl: "https://heart-soul-by-kfb.myshopify.com/",
  printifyUrl: "https://your-printify-store.example.com/",
};

export default function Page() {
  const [items, setItems] = useState<Product[]>([]);

  useEffect(() => {
    document.title = `${BRAND.name} — ${BRAND.tagline}`;
  }, []);

  useEffect(() => {
    fetch("/data/products.json")
      .then((r) => r.json())
      .then((data) => setItems(data.items || []))
      .catch(() => setItems([]));
  }, []);

  const tagged = items.filter(p => (p.tags || []).some(t => t.toLowerCase() === "bestseller"));
  const top = (tagged.length > 0 ? tagged : items).slice(0, 6);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-neutral-950/60 border-b border-neutral-800">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-amber-400 to-yellow-500 shadow" />
            <span className="font-semibold tracking-wide">{BRAND.name}</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#collections" className="hover:text-amber-300">Collections</a>
            <a href="#shop" className="hover:text-amber-300">Shop</a>
            <a href="#about" className="hover:text-amber-300">About</a>
            <a href="/press" className="hover:text-amber-300">Press</a>
            <a href="#contact" className="hover:text-amber-300">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <Link href={BRAND.shopifyUrl} target="_blank" className="px-4 py-2 bg-amber-500 text-black rounded-lg font-semibold hover:bg-amber-400">Shop Now</Link>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.06),transparent_60%)]" />
        <div className="mx-auto max-w-7xl px-4 py-20 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl md:text-5xl font-semibold leading-tight">
              Art that feels like <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-500 bg-clip-text text-transparent">home</span>.
            </h1>
            <p className="mt-4 text-neutral-300 max-w-prose">
              Hand-crafted artwork by Kathy Bobeck — abstracts, emotive figures, and dreamy celestial pieces. Printed with archival materials and shipped worldwide.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#collections" className="px-5 py-3 bg-amber-500 text-black rounded-lg font-semibold hover:bg-amber-400 inline-flex items-center">
                Browse Collections <ArrowRight className="ml-2 w-4 h-4" />
              </a>
              <a href={BRAND.printifyUrl} target="_blank" className="px-5 py-3 border border-neutral-700 bg-neutral-900 hover:bg-neutral-800 rounded-lg inline-flex items-center">
                Print Catalog
              </a>
            </div>
            <div className="mt-6 flex items-center gap-4 text-neutral-400 text-sm">
              <span className="inline-flex items-center gap-2"><Palette className="w-4 h-4" /> Teal · Cream · Black · Gold</span>
              <span className="inline-flex items-center gap-2"><ImageIcon className="w-4 h-4" /> High-Res Prints</span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-neutral-800 to-neutral-900 p-1 shadow-2xl">
              <div className="h-full w-full rounded-2xl bg-[conic-gradient(at_top_left,_var(--tw-gradient-stops))] from-neutral-900 via-neutral-800 to-neutral-900 grid place-items-center">
                <div className="text-center p-8">
                  <div className="text-amber-300 font-semibold tracking-wide">Featured</div>
                  <div className="mt-2 text-2xl">“Cosmic Lullaby”</div>
                  <p className="mt-2 text-neutral-300 text-sm max-w-md mx-auto">A watercolor-style nebula with gentle blues and purples, dotted with constellations in soft gold accents.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-10 border-y border-neutral-800 bg-neutral-950/50">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-3xl font-semibold">Top Sellers</h2>
          <p className="mt-2 text-neutral-300 max-w-prose">A quick peek at favorites. Click any to order on Shopify.</p>
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {top.map(p => (
              <a key={p.id} href={p.externalLink} target="_blank" rel="noreferrer" className="group">
                <div className="rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-900/60 relative aspect-square">
                  <Image src={p.image} alt={p.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover group-hover:scale-[1.02] transition" />
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="font-semibold">{p.title}</div>
                    <div className="text-amber-300 text-sm">{p.price}</div>
                  </div>
                  <div className="mt-1 text-xs text-neutral-400">Opens on Shopify</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="collections" className="py-16">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-3xl font-semibold">Collections</h2>
          <p className="mt-2 text-neutral-300 max-w-prose">Explore three core series — each with its own voice and mood. Click a product below to order via our store partners.</p>
        </div>
      </section>

      <section id="shop" className="py-16 bg-neutral-950/60 border-y border-neutral-800">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-3xl font-semibold">Shop Favorites</h2>
          <p className="mt-2 text-neutral-300 max-w-prose">Tap any image to order on our trusted partner (Shopify). Opens in a new tab.</p>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((p) => (
              <a key={p.id} href={p.externalLink} target="_blank" rel="noreferrer" className="group">
                <div className="rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-900/60 relative aspect-square">
                  <Image src={p.image} alt={p.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover group-hover:scale-[1.02] transition" />
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="font-semibold">{p.title}</div>
                    <div className="text-amber-300 text-sm">{p.price}</div>
                  </div>
                  <div className="mt-1 text-xs text-neutral-400">Opens on Shopify</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-16">
        <div className="mx-auto max-w-7xl px-4 grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-3xl font-semibold">About the Artist</h2>
            <p className="mt-3 text-neutral-300">Kathy Bobeck creates work that blends geometric calm with emotive line and celestial wonder. Each piece is crafted for high-resolution printing and matched to real-world products you can use every day.</p>
            <div className="mt-6 flex gap-3">
              <a href={BRAND.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-neutral-300 hover:text-amber-300"><Instagram className="w-4 h-4"/> Instagram</a>
              <a href={BRAND.facebook} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-neutral-300 hover:text-amber-300"><Facebook className="w-4 h-4"/> Facebook</a>
              <a href={`mailto:${BRAND.email}`} className="inline-flex items-center gap-2 text-neutral-300 hover:text-amber-300"><Mail className="w-4 h-4"/> Email</a>
            </div>
          </div>
          <div className="rounded-2xl bg-neutral-900/60 border border-neutral-800 p-6">
            <h3 className="font-semibold">Why external product pages?</h3>
            <p className="mt-2 text-neutral-300 text-sm">We fulfill through Shopify to offer secure checkout, live shipping rates, and fast global delivery. Clicking any product in the gallery opens its official product page.</p>
            <ul className="mt-4 text-sm list-disc list-inside text-neutral-300 space-y-1">
              <li>High-res images with alt text for accessibility</li>
              <li>UTM tracking on outbound links</li>
              <li>All links open in a new tab</li>
            </ul>
          </div>
        </div>
      </section>

      <footer id="contact" className="py-12 border-t border-neutral-800 bg-neutral-950/70">
        <div className="mx-auto max-w-7xl px-4 grid md:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-2xl font-semibold">Get in touch</h2>
            <p className="mt-2 text-neutral-300">Custom sizes, commissions, or wholesale? Send a note and we’ll get back quickly.</p>
            <form onSubmit={(e)=> e.preventDefault()} className="mt-6 grid gap-3 max-w-md">
              <input placeholder="Your email" required className="bg-neutral-900 border border-neutral-800 rounded-md px-3 py-2" />
              <textarea placeholder="How can we help?" rows={4} className="bg-neutral-900 border border-neutral-800 rounded-md px-3 py-2" />
              <button className="px-4 py-2 bg-amber-500 text-black rounded-lg font-semibold hover:bg-amber-400" type="submit">Send</button>
            </form>
          </div>
          <div className="text-sm text-neutral-400">
            <div className="font-semibold text-neutral-300">Soulful Brush Studios</div>
            <div>© {new Date().getFullYear()} All rights reserved.</div>
            <div className="mt-2">Site by Valor · <a className="underline hover:text-amber-300" href="/privacy">Privacy</a> · <a className="underline hover:text-amber-300" href="/terms">Terms</a></div>
          </div>
        </div>
      </footer>
    </div>
  );
}