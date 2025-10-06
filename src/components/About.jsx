"use client";

import { Target, Award, Users, ChevronDown } from "lucide-react";
import { useState } from "react";

export default function About() {
  const [activeAccordion, setActiveAccordion] = useState("mission");

  const toggleAccordion = (section) => {
    setActiveAccordion(activeAccordion === section ? null : section);
  };

  return (
    <section id="about" className="section-padding bg-white dark:bg-gray-900">
      <div className="container-custom">
        <div className="text-center mb-12">
          <p className="text-beige-600 dark:text-beige-400 font-semibold mb-2 uppercase tracking-wide">
            About Us
          </p>
          <h2 className="heading-secondary text-gray-900 dark:text-white">
            Learn About Arrowhead Hospice INC.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="bg-beige-50 dark:bg-gray-800 rounded-2xl p-8 flex items-center justify-center">
              <img
                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&h=600&fit=crop"
                alt="About us illustration"
                className="w-full max-w-md rounded-xl"
              />
            </div>
          </div>

          <div className="space-y-4">
            <div className="border border-beige-200 dark:border-gray-700 rounded-xl overflow-hidden">
              <button
                onClick={() => toggleAccordion("mission")}
                className="w-full flex items-center justify-between p-6 bg-beige-50 dark:bg-gray-800 hover:bg-beige-100 dark:hover:bg-gray-750 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <Target className="w-6 h-6 text-beige-600 dark:text-beige-400" />
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Our Mission
                  </h3>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-gray-600 dark:text-gray-400 transition-transform ${
                    activeAccordion === "mission" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {activeAccordion === "mission" && (
                <div className="p-6 bg-white dark:bg-gray-900">
                  <p className="text-gray-600 dark:text-gray-300">
                    At Arrowhead Hospice INC., our mission is to enhance the
                    lives of individuals and families by providing compassionate
                    and professional home care services. We are dedicated to
                    delivering personalized care plans that prioritize comfort,
                    safety, and dignity. With a commitment to integrity and
                    respect, we strive to exceed expectations and become a
                    trusted partner in caregiving.
                  </p>
                </div>
              )}
            </div>

            <div className="border border-beige-200 dark:border-gray-700 rounded-xl overflow-hidden">
              <button
                onClick={() => toggleAccordion("values")}
                className="w-full flex items-center justify-between p-6 bg-beige-50 dark:bg-gray-800 hover:bg-beige-100 dark:hover:bg-gray-750 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <Award className="w-6 h-6 text-beige-600 dark:text-beige-400" />
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Our Values
                  </h3>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-gray-600 dark:text-gray-400 transition-transform ${
                    activeAccordion === "values" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {activeAccordion === "values" && (
                <div className="p-6 bg-white dark:bg-gray-900">
                  <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                    <li className="flex items-start space-x-2">
                      <span className="text-beige-600 dark:text-beige-400 mt-1">
                        ✓
                      </span>
                      <span>
                        <strong>Compassion:</strong> We treat every patient with
                        empathy and kindness
                      </span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-beige-600 dark:text-beige-400 mt-1">
                        ✓
                      </span>
                      <span>
                        <strong>Excellence:</strong> We maintain the highest
                        standards of care
                      </span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-beige-600 dark:text-beige-400 mt-1">
                        ✓
                      </span>
                      <span>
                        <strong>Integrity:</strong> We operate with honesty and
                        transparency
                      </span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-beige-600 dark:text-beige-400 mt-1">
                        ✓
                      </span>
                      <span>
                        <strong>Respect:</strong> We honor the dignity of every
                        individual
                      </span>
                    </li>
                  </ul>
                </div>
              )}
            </div>

            <div className="border border-beige-200 dark:border-gray-700 rounded-xl overflow-hidden">
              <button
                onClick={() => toggleAccordion("commitment")}
                className="w-full flex items-center justify-between p-6 bg-beige-50 dark:bg-gray-800 hover:bg-beige-100 dark:hover:bg-gray-750 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <Users className="w-6 h-6 text-beige-600 dark:text-beige-400" />
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Our Commitment
                  </h3>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-gray-600 dark:text-gray-400 transition-transform ${
                    activeAccordion === "commitment" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {activeAccordion === "commitment" && (
                <div className="p-6 bg-white dark:bg-gray-900">
                  <p className="text-gray-600 dark:text-gray-300">
                    We are committed to providing patient and family-oriented
                    care, ensuring those closest to you are actively involved in
                    our support programs. We believe true happiness comes when
                    your needs and wishes are honored, focusing on enhancing
                    quality of life rather than pursuing aggressive treatments.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
