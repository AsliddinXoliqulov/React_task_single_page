import {
  Baseline,
  ChartColumnDecreasing,
  Facebook,
  Fuel,
  Handbag,
  Linkedin,
  Settings,
  ShieldBan,
  Truck,
  Twitter,
  UserRound
} from "lucide-react"

export default function App() {
  return (
    <div className="text-gray-900 min-h-screen scroll-smooth bg-gray-100">
      <header className="bg-white fixed w-full border-b">
        <div className="py-4 mx-auto max-w-6xl flex items-center justify-between px-6">
          <div className="gap-8 flex items-center">
            <div className="font-bold gap-2 flex items-center">
              <div className="text-white bg-black rounded h-8 w-8 flex items-center justify-center text-xs">
                <Truck />
              </div>
              <span>MACK</span>
            </div>

            <nav className="text-gray-600 hidden md:flex gap-5 items-center text-sm">
              <a href="#Trucks">Trucks</a>
              <a href="#Parts">Parts</a>
              <a href="#Support">Support</a>
            </nav>
          </div>

          <button className="text-white text-sm rounded px-4 py-2 bg-black">
            Contact Dealer
          </button>
        </div>
      </header>

      <main>
        <section
          id="Trucks"
          className="pt-32 pb-16 px-6 gap-10 max-w-6xl mx-auto grid items-center md:grid-cols-2"
        >
          <div>
            <p className="text-gray-400 text-sm mb-3">Mack Anthem</p>

            <h1 className="font-bold max-w-md text-4xl leading-tight md:text-5xl">
              Built for the Road Ahead
            </h1>

            <p className="mt-5 max-w-xl text-gray-600 leading-7">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Exercitationem unde cumque dignissimos, fugit voluptas
              distinctio quasi, porro illo eveniet at adipisci magni
              asperiores molestias earum.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button className="text-white rounded px-5 py-3 text-sm bg-black">
                Configure & Price
              </button>
              <button className="text-sm border rounded px-5 py-3 bg-white">
                Download Brochure
              </button>
            </div>
          </div>

          <div className="shadow p-3 rounded-xl bg-white">
            <img
              src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80"
              alt="Truck"
              className="rounded-lg object-cover w-full h-80"
            />
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="px-6 max-w-6xl mx-auto">
            <div className="mb-10 text-center">
              <h2 className="font-bold text-3xl">Technical Specifications</h2>
              <p className="text-gray-500 mt-3 text-sm">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </p>
            </div>


            <div className="sm:grid-cols-2 lg:grid-cols-4 grid gap-5">
              <div className="shadow-sm rounded-xl p-6 bg-white">
                <div className="rounded text-white h-10 w-10 mb-4 bg-black flex items-center justify-center">
                  <Fuel />
                </div>
                <h3 className="font-semibold">Engine</h3>
                <p className="mt-3 text-gray-700 text-sm">Lorem ipsum dolor</p>
                <p className="mt-1 text-gray-500 text-sm">Lorem ipsum</p>
              </div>

              <div className="p-6 rounded-xl shadow-sm bg-white">
                <div className="mb-4 rounded bg-black text-white w-10 h-10 flex items-center justify-center">
                  <Handbag />
                </div>
                <h3 className="font-semibold">Fuel Economy</h3>
                <p className="text-sm mt-3 text-gray-700">Lorem ipsum dolor</p>
                <p className="text-sm mt-1 text-gray-500">Lorem ipsum</p>
              </div>

              <div className="bg-white p-6 shadow-sm rounded-xl">
                <div className="flex justify-center items-center text-white bg-black rounded mb-4 h-10 w-10">
                  <Baseline />
                </div>
                <h3 className="font-semibold">GVWR</h3>
                <p className="text-gray-700 text-sm mt-3">Lorem ipsum dolor</p>
                <p className="text-gray-500 text-sm mt-1">Lorem ipsum</p>
              </div>

              <div className="rounded-xl bg-white shadow-sm p-6">
                <div className="text-white flex items-center justify-center mb-4 rounded h-10 w-10 bg-black">
            <Settings />
                </div>
                <h3 className="font-semibold">Wheelbase</h3>
                <p className="mt-3 text-sm text-gray-700">Lorem ipsum dolor</p>
                <p className="mt-1 text-sm text-gray-500">Lorem ipsum</p>
              </div>
            </div>
          </div>
        </section>

        <section id="Parts" className="py-16 px-6 max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-bold text-3xl">Key Features</h2>
            <p className="mt-3 text-gray-500 text-sm">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </p>
          </div>

          <div className="md:grid-cols-3 gap-8 grid">
            <div className="text-center">
              <div className="justify-center flex mx-auto items-center rounded-full h-14 w-14 bg-gray-200">
                <ShieldBan />
              </div>
              <h3 className="text-lg mt-5 font-semibold">Safety First</h3>
              <p className="leading-6 mt-3 text-sm text-gray-500">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Voluptatum, consequatur laboriosam. Quae, molestiae.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-gray-200 flex justify-center items-center rounded-full w-14 h-14 mx-auto">
                <ChartColumnDecreasing />
              </div>
              <h3 className="font-semibold text-lg mt-5">Connected</h3>
              <p className="text-gray-500 text-sm leading-6 mt-3">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Voluptatum, consequatur laboriosam. Quae, molestiae.
              </p>
            </div>

            <div className="text-center">
              <div className="h-14 w-14 rounded-full bg-gray-200 flex items-center justify-center mx-auto">
                <UserRound />
              </div>
              <h3 className="mt-5 font-semibold text-lg">Driver Comfort</h3>
              <p className="mt-3 leading-6 text-gray-500 text-sm">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Voluptatum, consequatur laboriosam. Quae, molestiae.
              </p>
            </div>
          </div>
        </section>

        <section className="pb-16 px-6 max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold">Gallery</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            <div className="shadow-sm rounded-xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80"
                alt="Gallery 1"
                className="object-cover h-56 w-full"
              />
            </div>

            <div className="overflow-hidden rounded-xl shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=80"
                alt="Gallery 2"
                className="w-full h-56 object-cover"
              />
            </div>

            <div className="rounded-xl shadow-sm overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80"
                alt="Gallery 3"
                className="h-56 object-cover w-full"
              />
            </div>
          </div>
        </section>

        <section className="text-white py-16 bg-black">
          <div className="text-center px-6 max-w-4xl mx-auto">
            <h2 className="font-bold text-3xl">
              Ready to Experience the Mack Anthem?
            </h2>
            <p className="text-sm mt-4 text-gray-300">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Accusamus, asperiores beatae. Reprehenderit, sunt.
            </p>

            <div className="gap-3 mt-8 flex flex-wrap justify-center">
              <button className="text-black bg-white rounded px-5 py-3 text-sm">
                Find a Dealer
              </button>
              <button className="px-5 py-3 rounded border border-white/30 text-sm">
                Request Quote
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer id="Support" className="bg-slate-900 text-white">
        <div className="md:grid-cols-4 gap-10 py-12 px-6 max-w-6xl mx-auto grid">
          <div>
            <div className="gap-2 font-bold flex items-center">
              <div className="text-black bg-white rounded h-6 w-6 flex items-center justify-center text-xs">
                <Truck />
              </div>
              <span>MACK</span>
            </div>
            <p className="text-gray-400 mt-4 text-sm">
              Lorem ipsum dolor sit amet consectetur.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Products</h3>
            <p className="text-sm mt-4 text-gray-400">Lorem ipsum</p>
            <p className="text-sm mt-2 text-gray-400">Lorem ipsum</p>
            <p className="text-sm mt-2 text-gray-400">Lorem ipsum</p>
          </div>

          <div>
            <h3 className="font-semibold">Support</h3>
            <p className="mt-4 text-sm text-gray-400">Lorem ipsum</p>
            <p className="mt-2 text-sm text-gray-400">Lorem ipsum</p>
            <p className="mt-2 text-sm text-gray-400">Lorem ipsum</p>
          </div>

          <div>
            <h3 className="font-semibold">Connect</h3>
            <div className="flex gap-3 mt-4 text-gray-400">
              <span>
                <Facebook />
              </span>
              <span>
                <Twitter />
              </span>
              <span>
                <Linkedin />
              </span>
            </div>
          </div>
        </div>

        <div className="py-5 text-center text-sm border-t border-white/10 text-gray-500">
          © 2024 Mack Trucks. All rights reserved. <br />
          https://www.figma.com/design/bEZfUQTrqxpvGJc1GIy5bM/Single-Page-Websites--Community-?node-id=1-93&t=fIBqzPzQVYS1Jtcx-0
        </div>
      </footer>
    </div>
  )
}