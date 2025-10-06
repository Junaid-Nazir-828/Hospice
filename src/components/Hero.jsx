"use client";

import { ArrowRight, Heart } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-gradient-to-br from-beige-100 via-white to-beige-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 pt-24"
    >
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 bg-beige-200 dark:bg-beige-800 px-4 py-2 rounded-full">
              <Heart className="w-5 h-5 text-beige-700 dark:text-beige-300" />
              <span className="text-sm font-medium text-beige-800 dark:text-beige-200">
                Compassionate Care Since 2024
              </span>
            </div>

            <h1 className="heading-primary text-gray-900 dark:text-white">
              Providing you with the need you most depend on.
            </h1>

            <p className="text-body text-gray-600 dark:text-gray-300 max-w-xl">
              Our agency provides you with the comfort and assurance that your
              loved ones are being taken care of by those you rely on.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#services"
                className="btn-primary bg-beige-600 hover:bg-beige-700 text-white text-center"
              >
                Explore Now
              </a>

              <a
                href="#contact"
                className="btn-primary bg-white dark:bg-gray-800 border-2 border-beige-600 dark:border-beige-500 text-beige-700 dark:text-beige-300 hover:bg-beige-50 dark:hover:bg-gray-700 text-center flex items-center justify-center space-x-2"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8">
              <div>
                <p className="text-3xl font-bold text-beige-700 dark:text-beige-300">
                  24/7
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  On-Call Care
                </p>
              </div>
              <div>
                <p className="text-3xl font-bold text-beige-700 dark:text-beige-300">
                  15+
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Services
                </p>
              </div>
              <div>
                <p className="text-3xl font-bold text-beige-700 dark:text-beige-300">
                  100%
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Dedicated
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=800&h=600&fit=crop"
                alt="Healthcare professionals"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-beige-900/40 to-transparent"></div>
            </div>

            <div className="absolute -bottom-6 -left-6 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl max-w-xs">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Our Mission
              </p>
              <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                To enhance the lives of individuals and families by providing
                compassionate and professional home care services.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
