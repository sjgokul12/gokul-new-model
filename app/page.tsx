'use client'

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Menu, X } from "lucide-react"
import { title } from "process"

export default function Page() {
  const [filter, setFilter] = useState("All")
  const [navOpen, setNavOpen] = useState(false)

  const destinations = [
    { title: "Bali", price: "$960", duration: "7 Days", image: "/images/bali.jpg" },
    { title: "Santorini", price: "$1200", duration: "5 Days", image: "/images/santorini.jpg" },
    { title: "Paris", price: "$1900", duration: "5 Days", image: "/images/paris.jpg" },
    { title: "Peru", price: "$800", duration: "6 Days", image: "/images/peru.jpg" },
    { title: "Switzerland", price: "$1500", duration: "8 Days", image: "/images/switzerland.jpg" },
    { title: "Dubai", price: "$1100", duration: "5 Days", image: "/images/dubai.jpg" },
    { title: "Iceland", price: "$1400", duration: "6 Days", image: "/images/iceland.jpg" },
   { title: "TajMahal", price: "$1900", duration: "5 Days", image: "/images/tajmahal.jpg" },
   { title: "AustraliaSydney", price: "$2300", duration: "5 Days", image: "/images/australiasydney.jpg" },

  ]

  return (
    <div className="min-h-screen bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/background.jpg')" }}>
      <main className="min-h-screen font-sans ">
        {/* Navbar */}
<nav className="backdrop-blur-md bg-white/10 border border-white/30 shadow-sm rounded-full mx-4 mt-4 px-6 py-3 flex items-center justify-between relative z-50 max-w-7xl mx-auto">
  <h1 className="text-xl font-bold text-white">
    <span className="text-orange-400">SJ Travel</span>Co
  </h1>

  {/* Mobile Toggle */}
  <div className="md:hidden">
    <button onClick={() => setNavOpen(!navOpen)} className="text-white">
      {navOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
    </button>
  </div>

  {/* Nav Links */}
  <ul
    className={`absolute md:static top-16 left-4 right-4 md:right-auto md:left-auto bg-white/10 md:bg-transparent backdrop-blur-md md:backdrop-blur-0 rounded-xl md:rounded-none border border-white/20 md:border-none md:flex md:space-x-6 px-6 py-4 md:p-0 transition-all duration-300 ease-in-out ${
      navOpen ? "block" : "hidden md:flex"
    }`}
  >
    {['Destination', 'Services', 'Schedule', 'Contact'].map((item, i) => (
      <li key={i} className="py-2 md:py-0 text-white hover:text-gray-800 transition font-medium">
        <a href="#">{item}</a>
      </li>
    ))}
  </ul>

  {/* Auth Buttons */}
  <div className="hidden md:flex space-x-2">
    <Button variant="outline" className="rounded-full border-white text-black hover:border-orange-400 hover:text-orange-400">
      Login
    </Button>
    <Button className="rounded-full bg-orange-500 text-white hover:bg-orange-400">
      Sign up
    </Button>
  </div>
</nav>


        {/* Hero Section */}
        <section className="px-6 py-16 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <Badge variant="secondary" className="mb-2">Best Destinations Around The World</Badge>
            <h2 className="text-4xl text-white font-bold leading-tight mb-4">
              Travel, enjoy and live a new and full life
            </h2>
            <p className="mb-6 text-orange-500">
              Discover amazing places at exclusive deals. Explore, experience, and enjoy the best vacations around the world.
            </p>
            <div className="space-x-4">
              <Button>Find Destinations</Button>
              <Button variant="outline">Learn More</Button>
            </div>
          </div>
          <div className="bg-white bg-opacity-90 shadow rounded-lg p-6 space-y-4">
            <h3 className="text-lg font-semibold">Find your next trip</h3>
            <Input placeholder="Enter destination" />
            <Input placeholder="Select date" />
            <Button className="w-full">Search</Button>
          </div>
        </section>

        {/* Services Section */}
        <section className="px-6 py-16 text-center ">
          <Badge className="mb-4">Category</Badge>
          <h3 className="text-2xl font-bold mb-6">We offer Best Services</h3>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {["Guided Tours", "Best Destinations", "Group Adventure"].map((title, i) => (
              <Card key={i} className="bg-gradient-to-b from-orange-500 to-orange-200 shadow-md">
                <CardContent className="p-6">
                  <h4 className="font-semibold text-lg mb-2">{title}</h4>
                  <p className="text-sm text-gray-700">
                    Many desktop publishing packages and web page editors now use Lorem Ipsum.
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Destinations Section */}
        <section className="px-6 py-16 text-center">
          <Badge className="mb-4">Top Destination</Badge>
          <h3 className="text-2xl font-bold mb-6">Explore Top Destination</h3>
          <div className="flex justify-center flex-wrap gap-2 mb-6">
            {["All", "Asia", "Europe", "Desert", "Winter", "Tropical"].map(tag => (
              <Button
                key={tag}
                variant={filter === tag ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(tag)}
              >
                {tag}
              </Button>
            ))}
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {destinations.map((place, i) => (
              <Card key={i} className="text-left">
                <img
                  src={place.image}
                  alt={place.title}
                  className="w-full h-40 object-cover rounded-t-md"
                />
                <CardContent className="p-4">
                  <h4 className="font-semibold text-lg">{place.title}</h4>
                  <p className="text-sm text-gray-600">{place.duration}</p>
                  <p className="text-orange-500 font-bold mt-2">{place.price}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="px-6 py-16 text-center ">
          <Badge className="mb-4">Newsletter</Badge>
          <h3 className="text-2xl font-bold mb-4">Subscribe & Get Offers</h3>
          <p className="text- font-bold mb-6 max-w-xl mx-auto">
            Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text.
          </p>
          <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-2">
            <Input placeholder="Enter your email" />
            <Button>Subscribe</Button>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center py-8 text-sm text-gray-500 bg-white bg-opacity-80">
          &copy; 2025 SJ TravelCo. All rights reserved.
        </footer>
      </main>
    </div>
  )
}
