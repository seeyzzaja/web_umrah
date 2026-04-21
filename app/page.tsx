// =============================
// PREMIUM UMROH LANDING PAGE (ALL-IN-ONE)
// Next.js App Router + Tailwind + shadcn style
// =============================

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const WA_LINK =
  "https://wa.me/628XXXXXXXXXX?text=Assalamu'alaikum,%20saya%20ingin%20bertanya%20tentang%20paket%20umroh";

export default function Page() {
  return (
    <main className="font-sans bg-white text-gray-800">
      <Hero />
      <Trust />
      <About />
      <Packages />
      <WhyUs />
      <Testimonials />
      <Gallery />
      <FAQ />
      <CTA />
      <Footer />
      <FloatingWA />
    </main>
  );
}

// ================= HERO =================
function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center text-white">
      <Image
        src="/kaaba.jpg"
        alt="Kaaba"
        fill
        className="object-cover"
        priority
      />

      <div className="absolute inset-0 bg-black/60" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative text-center max-w-3xl px-6"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Berangkat Umroh Nyaman & Aman
        </h1>
        <p className="mb-6 text-lg">
          Berangkat Pasti, Tanpa Pending, Didampingi Ustadz Berpengalaman
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="#paket"
            className="bg-emerald-600 hover:bg-emerald-700 px-6 py-3 rounded-xl"
          >
            Lihat Paket
          </a>
          <a
            href={WA_LINK}
            className="bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-3 rounded-xl"
          >
            Konsultasi Sekarang
          </a>
        </div>

        <p className="mt-6 text-sm opacity-80">
          ✔ 10.000+ Jamaah • ✔ Izin Resmi Kemenag • ⭐ 4.9 Rating
        </p>
      </motion.div>
    </section>
  );
}

// ================= TRUST =================
function Trust() {
  return (
    <section className="py-16 text-center">
      <h2 className="text-2xl font-bold mb-10">Dipercaya Ribuan Jamaah</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
        <Card>⭐ 4.9 Rating</Card>
        <Card>✔ Izin Kemenag</Card>
        <Card>✈ Maskapai Resmi</Card>
        <Card>🏨 Hotel Bintang 5</Card>
      </div>
    </section>
  );
}

// ================= ABOUT =================
function About() {
  return (
    <section className="py-20 bg-gray-50 text-center px-6">
      <h2 className="text-3xl font-bold mb-6">Tentang Kami</h2>
      <p className="max-w-3xl mx-auto">
        Kami adalah travel umroh terpercaya dengan pengalaman lebih dari 10 tahun
        melayani ribuan jamaah dari seluruh Indonesia. Legalitas resmi,
        transparan, dan amanah.
      </p>
    </section>
  );
}

// ================= PACKAGES =================
function Packages() {
  const packages = [
    {
      name: "Umroh Reguler",
      price: "25 Juta",
      badge: "Promo",
      seats: "Sisa 5 Kursi",
    },
    {
      name: "Umroh VIP",
      price: "35 Juta",
      badge: "Best Seller",
      seats: "Sisa 3 Kursi",
    },
  ];

  return (
    <section id="paket" className="py-20">
      <h2 className="text-3xl font-bold text-center mb-12">
        Paket Umroh
      </h2>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto px-6">
        {packages.map((p, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="bg-white shadow-xl rounded-2xl p-6 border"
          >
            <span className="bg-yellow-400 text-black px-3 py-1 rounded-full text-sm">
              {p.badge}
            </span>
            <h3 className="text-xl font-bold mt-4">{p.name}</h3>
            <p className="text-2xl text-emerald-600 font-bold">
              {p.price}
            </p>

            <ul className="mt-4 space-y-2 text-sm">
              <li>✔ 9 Hari</li>
              <li>✔ Hotel Bintang 5</li>
              <li>✔ Maskapai Garuda</li>
            </ul>

            <p className="text-red-500 mt-4">🔥 {p.seats}</p>

            <a
              href={WA_LINK}
              className="block mt-6 bg-emerald-600 text-white text-center py-3 rounded-xl"
            >
              Ambil Paket
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ================= WHY US =================
function WhyUs() {
  const items = [
    "Hotel dekat Masjid",
    "Pembimbing berpengalaman",
    "Makanan halal Indonesia",
    "Jadwal pasti tanpa pending",
  ];

  return (
    <section className="py-20 bg-gray-50 text-center">
      <h2 className="text-3xl font-bold mb-10">Kenapa Pilih Kami?</h2>
      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {items.map((i, idx) => (
          <Card key={idx}>✔ {i}</Card>
        ))}
      </div>
    </section>
  );
}

// ================= TESTIMONIAL =================
function Testimonials() {
  return (
    <section className="py-20 text-center">
      <h2 className="text-3xl font-bold mb-8">Testimoni Jamaah</h2>
      <p className="max-w-xl mx-auto italic">
        "Alhamdulillah pelayanan sangat memuaskan, hotel dekat, makan enak, sangat direkomendasikan!"
      </p>
    </section>
  );
}

// ================= GALLERY =================
function Gallery() {
  return (
    <section className="py-20 bg-gray-50 text-center">
      <h2 className="text-3xl font-bold mb-10">Galeri</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="relative h-40">
            <Image
              src={`/g${i}.jpg`}
              alt="gallery"
              fill
              className="object-cover rounded-xl"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

// ================= FAQ =================
function FAQ() {
  return (
    <section className="py-20 max-w-3xl mx-auto px-6">
      <h2 className="text-3xl font-bold mb-8">FAQ</h2>
      <div className="space-y-4">
        <p><b>Syarat umroh?</b> Paspor & vaksin</p>
        <p><b>DP?</b> Mulai 5 juta</p>
        <p><b>Cicilan?</b> Bisa</p>
      </div>
    </section>
  );
}

// ================= CTA =================
function CTA() {
  const [time, setTime] = useState(86400);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((t) => (t > 0 ? t - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const hours = Math.floor(time / 3600);
  const minutes = Math.floor((time % 3600) / 60);

  return (
    <section className="py-20 bg-emerald-700 text-white text-center">
      <h2 className="text-3xl font-bold mb-4">
        Kuota Terbatas, Segera Amankan Kursi Anda!
      </h2>

      <p className="mb-6 text-xl">
        ⏳ {hours} Jam {minutes} Menit
      </p>

      <a
        href={WA_LINK}
        className="bg-yellow-400 text-black px-8 py-4 rounded-xl text-lg"
      >
        Chat WhatsApp Sekarang
      </a>
    </section>
  );
}

// ================= FOOTER =================
function Footer() {
  return (
    <footer className="py-10 text-center bg-gray-900 text-white">
      <p>© 2026 Travel Umroh Premium</p>
      <p>Jl. Contoh Alamat No.1</p>
    </footer>
  );
}

// ================= FLOATING WA =================
function FloatingWA() {
  return (
    <a
      href={WA_LINK}
      className="fixed bottom-5 right-5 bg-emerald-600 text-white px-4 py-3 rounded-full shadow-xl animate-bounce"
    >
      Chat WA
    </a>
  );
}

// ================= UI CARD =================
function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-6">{children}</div>
  );
}
