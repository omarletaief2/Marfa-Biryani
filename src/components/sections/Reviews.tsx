"use client";

import SectionReveal from "@/components/ui/SectionReveal";
import ReviewCarousel from "@/components/ui/ReviewCarousel";
import { reviews } from "@/lib/constants";

export default function Reviews() {
  return (
    <SectionReveal className="py-24 md:py-32 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-20">
          <span className="font-body text-gold tracking-[0.25em] uppercase text-sm">
            Testimonials
          </span>
          <h2 className="font-heading text-dark text-3xl md:text-5xl mt-4">
            What Our Guests Say
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mt-6" />
        </div>

        <ReviewCarousel reviews={reviews} />
      </div>
    </SectionReveal>
  );
}
