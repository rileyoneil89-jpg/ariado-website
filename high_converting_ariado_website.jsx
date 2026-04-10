import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function AriadoWebsite() {
  return (
    <div className="bg-black text-white font-sans">
      {/* HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold leading-tight"
        >
          Ariado Mechanical Group Inc.
        </motion.h1>
        <p className="mt-6 text-xl max-w-2xl text-gray-300">
          Reliable HVAC & Gas Services in Mississauga. Fast, professional, and trusted when it matters most.
        </p>
        <div className="mt-8 flex gap-4">
          <Button className="text-lg px-6 py-4">Call Now</Button>
          <Button variant="outline" className="text-lg px-6 py-4">Get a Quote</Button>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="bg-white text-black py-10 text-center">
        <h2 className="text-3xl font-semibold">5.0 ⭐ Rated HVAC Contractor</h2>
        <p className="mt-2">Quality work. Fair pricing. Fast response times.</p>
      </section>

      {/* SERVICES */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            "Furnace Repair & Installation",
            "Gas Fireplace Repair",
            "Humidifier Services",
            "Emergency Red Tag Repairs",
            "HVAC Maintenance",
            "Gas Line Work",
          ].map((service, i) => (
            <Card key={i} className="bg-gray-900 border-gray-800">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold">{service}</h3>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* REVIEWS */}
      <section className="bg-gray-900 py-20 px-6">
        <h2 className="text-4xl font-bold text-center mb-12">What Clients Say</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            "Quick response and solved our Enbridge red tag issue fast. Very professional.",
            "Fixed our fireplace in the middle of winter. Friendly and efficient.",
            "Knowledgeable, meticulous, and great work ethic. Highly recommend.",
          ].map((review, i) => (
            <Card key={i} className="bg-black border-gray-800">
              <CardContent className="p-6 text-gray-300">{review}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center px-6">
        <h2 className="text-4xl font-bold">Need HVAC Help Today?</h2>
        <p className="mt-4 text-gray-300">Call now or request a quote for fast service.</p>
        <Button className="mt-6 text-lg px-8 py-5">Call (416) 220-4307</Button>
      </section>

      {/* CONTACT FORM */}
      <section className="bg-gray-950 py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-10">Get a Free Quote</h2>
          <div className="grid gap-4">
            <Input placeholder="Full Name" />
            <Input placeholder="Phone Number" />
            <Input placeholder="Email" />
            <Textarea placeholder="Describe your issue" />
            <Button className="mt-4">Submit Request</Button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-center text-gray-500 text-sm">
        <p>Ariado Mechanical Group Inc. • Mississauga, ON</p>
        <p>Phone: (416) 220-4307</p>
      </footer>
    </div>
  );
}
