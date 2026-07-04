"use client";

import { MapPin, Phone, Star } from "lucide-react";
import SectionReveal from "@/components/ui/SectionReveal";
import Button from "@/components/ui/Button";
import { siteConfig } from "@/lib/constants";

export default function RestaurantInfo() {
  return (
    <SectionReveal
      id="location"
      className="py-24 md:py-32 px-6 bg-dark"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-20">
          <span className="font-body text-gold tracking-[0.25em] uppercase text-sm">
            Visit Us
          </span>
          <h2 className="font-heading text-white text-3xl md:text-5xl mt-4">
            Restaurant Information
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mt-6" />
        </div>

        <div className="max-w-lg mx-auto">
          <div className="bg-white/[0.03] border border-white/10 p-10 md:p-12">
            <div className="text-center mb-10">
              <h3 className="font-heading text-white text-3xl">
                {siteConfig.name}
              </h3>
              <p className="font-body text-gold text-sm mt-2 tracking-wider">
                {siteConfig.nameArabic}
              </p>
            </div>

            <div className="space-y-6 mb-10">
              <div className="flex items-center gap-4">
                <MapPin className="text-gold w-5 h-5 shrink-0" />
                <div>
                  <p className="font-body text-sm text-white/50">Location</p>
                  <p className="font-body text-white">{siteConfig.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Phone className="text-gold w-5 h-5 shrink-0" />
                <div>
                  <p className="font-body text-sm text-white/50">Phone</p>
                  <p className="font-body text-white">{siteConfig.phone}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Star className="text-gold w-5 h-5 shrink-0" />
                <div>
                  <p className="font-body text-sm text-white/50">
                    Google Rating
                  </p>
                  <p className="font-body text-white">
                    {siteConfig.googleRating} ⭐
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="primary"
                size="lg"
                href={`tel:${siteConfig.phone}`}
                className="flex-1"
              >
                <Phone className="w-4 h-4 mr-2" />
                Call Now
              </Button>
              <Button
                variant="outline"
                size="lg"
                href={siteConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 border-gold text-gold hover:bg-gold hover:text-dark"
              >
                <MapPin className="w-4 h-4 mr-2" />
                Open Google Maps
              </Button>
            </div>
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}
