"use client";
import Image from "next/image";
import Link from "next/link";

export default function MediConnect() {
  return (
    <main className="bg-blue-50 text-gray-900">
      {/* Navbar */}
      <header className="bg-white shadow sticky top-0 z-50">
        <nav className="container mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-extrabold text-blue-700 italic">🏥 MediConnect</h1>
          <ul className="flex gap-6 text-lg italic">
            <li><Link href="#home" className="hover:text-blue-600">Home</Link></li>
            <li><Link href="#about" className="hover:text-blue-600">About</Link></li>
            <li><Link href="#services" className="hover:text-blue-600">Services</Link></li>
            <li><Link href="#contact" className="hover:text-blue-600">Contact</Link></li>
          </ul>
        </nav>
      </header>

      {/* Hero Banner (1 banner) */}
      <section id="home" className="relative h-[70vh] flex items-center justify-center text-center text-white">
        <Image src="/a.jpg" alt="Hospital Banner" layout="fill" objectFit="cover" className="z-[-1]" />
        <div className="bg-black/50 p-8 rounded-xl">
          <h2 className="text-5xl font-extrabold italic mb-4">Your Health, Our Priority</h2>
          <p className="text-lg italic mb-6 max-w-xl mx-auto">
            Book online appointments and get trusted medical advice instantly.
          </p>
          <a href="#services" className="bg-white text-blue-700 px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition">
            Book Appointment
          </a>
        </div>
      </section>

      {/* About Section with 1 image */}
      <section id="about" className="container mx-auto py-20 text-center">
        <h2 className="text-3xl font-bold italic text-blue-700 mb-6">About Us</h2>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <Image src="/g.jpg" alt="Doctor Team" width={500} height={300} className="rounded-xl shadow-lg" />
          <p className="text-lg italic text-gray-700 text-left">
            MediConnect is a platform that connects patients with certified doctors.
            We provide instant booking, online consultation, and health tips to make
            healthcare accessible for everyone.
          </p>
        </div>
      </section>

      {/* Services Section with 1 image */}
      <section id="services" className="container mx-auto py-20 text-center">
        <h2 className="text-3xl font-bold italic text-blue-700 mb-12">Our Services</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
            <Image src="/b.jpg" alt="Doctor Appointment" width={400} height={250} className="rounded-md mx-auto" />
            <h3 className="text-xl font-semibold italic text-blue-700 mt-4">Online Appointments</h3>
            <p className="text-gray-600 italic mt-2">
              Book your doctor appointments online with ease and save time.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
            <Image src="/c.jpg" alt="Health Tips" width={400} height={250} className="rounded-md mx-auto" />
            <h3 className="text-xl font-semibold italic text-blue-700 mt-4">Health Tips</h3>
            <p className="text-gray-600 italic mt-2">
              Get daily medical advice, wellness tips, and preventive care guides.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto py-20 text-center">
        <h2 className="text-3xl font-bold italic text-blue-700 mb-6">Contact Us</h2>
        <form className="max-w-md mx-auto bg-white p-6 rounded-2xl shadow space-y-4">
          <input type="text" placeholder="Your Name" className="w-full border p-2 rounded-md" />
          <input type="email" placeholder="Your Email" className="w-full border p-2 rounded-md" />
          <textarea placeholder="Your Message" className="w-full border p-2 rounded-md"></textarea>
          <button className="bg-blue-700 text-white px-6 py-2 rounded-full hover:bg-blue-800 transition">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-blue-700 py-6 text-center text-white">
        <p className="italic">© 2025 MediConnect. Caring for your health.</p>
      </footer>
    </main>
  );
}
