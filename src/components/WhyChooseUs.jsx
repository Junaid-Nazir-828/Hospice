"use client";

import { Heart, Users, Shield, Clock } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      icon: Heart,
      title: "Compassionate Caregivers",
      description:
        "Our caregivers are trained to provide respectful and dignified support, ensuring comfort and safety at all times.",
    },
    {
      icon: Users,
      title: "Personalized Care Plans",
      description:
        "We create customized care plans tailored to each individual's unique needs and preferences.",
    },
    {
      icon: Shield,
      title: "Comprehensive Services",
      description:
        "From personal care to medical assistance, we offer a full spectrum of home care services.",
    },
    {
      icon: Clock,
      title: "Commitment to Quality",
      description:
        "24/7 on-call support with dedicated professionals ready to assist you and your loved ones.",
    },
  ];

  return (
    <section className="section-padding bg-gradient-to-br from-beige-50 via-white to-beige-100 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800">
      <div className="container-custom">
        <div className="text-center mb-12">
          <p className="text-beige-600 dark:text-beige-400 font-semibold mb-2 uppercase tracking-wide">
            Why Choose Us?
          </p>
          <h2 className="heading-secondary text-gray-900 dark:text-white">
            Experience the Arrowhead Difference
          </h2>
          <p className="text-body text-gray-600 dark:text-gray-300 mt-4 max-w-3xl mx-auto">
            At Arrowhead Hospice, we understand that choosing a home care
            provider is a significant decision for you and your loved ones. Here
            are several reasons why we stand out in providing compassionate and
            professional home care services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="card bg-white dark:bg-gray-800 border border-beige-200 dark:border-gray-700 group"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-xl bg-beige-100 dark:bg-beige-900 flex items-center justify-center group-hover:bg-beige-600 dark:group-hover:bg-beige-600 transition-colors">
                    <feature.icon className="w-7 h-7 text-beige-700 dark:text-beige-300 group-hover:text-white transition-colors" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block bg-beige-100 dark:bg-gray-800 rounded-2xl p-8 max-w-2xl">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Ready to Get Started?
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              We believe true happiness comes when your needs and wishes are
              honored. Our services focus on enhancing the quality of life,
              allowing you to live as fully and comfortably as possible.
            </p>

            <a
              href="#contact"
              className="btn-primary bg-beige-600 hover:bg-beige-700 text-white inline-block"
            >
              Contact Us Today
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
