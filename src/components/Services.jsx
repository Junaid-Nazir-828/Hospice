"use client";

import {
  User,
  Users as UsersIcon,
  Activity,
  Sparkles,
  Pill,
  Home,
  Bed,
  Heart,
  HeartPulse,
} from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: User,
      title: "Personal Care",
      description:
        "Our personal care services are designed to assist with daily activities such as bathing, grooming, dressing, and medication reminders. Our caregivers are trained to provide respectful and dignified support, ensuring comfort and safety at all times.",
    },
    {
      icon: UsersIcon,
      title: "Companionship",
      description:
        "We understand the importance of social interaction and emotional well-being. Our companionship services offer friendly support and meaningful engagement, helping to reduce loneliness and enhance overall quality of life for our clients.",
    },
    {
      icon: Activity,
      title: "Medical Assistance",
      description:
        "From chronic condition management to post-surgery recovery, our skilled nursing care and medical assistance services provide essential support in the comfort of home. We coordinate closely with healthcare professionals to ensure comprehensive care.",
    },
    {
      icon: Sparkles,
      title: "Specialized Care Programs",
      description:
        "We offer specialized care programs tailored to specific needs, respite care for family caregivers, and transitional care following hospital discharge. Each program is customized to meet individual requirements and promote independence.",
    },
    {
      icon: HeartPulse,
      title: "Nursing Services",
      description:
        "Professional nursing care provided by skilled registered nurses who manage medical care and are highly trained in assessing and managing pain and discomfort.",
    },
    {
      icon: Pill,
      title: "Medication Management",
      description:
        "All medications related to hospice diagnosis are provided and managed by our team to ensure proper care and comfort.",
    },
    {
      icon: Home,
      title: "Home Medical Equipment",
      description:
        "We provide necessary home medical equipment to support patient care and ensure comfort in the home environment.",
    },
    {
      icon: Bed,
      title: "Respite Care",
      description:
        "Respite care services for family caregivers, providing temporary relief while ensuring continuous quality care for your loved ones.",
    },
    {
      icon: Heart,
      title: "Bereavement Support",
      description:
        "Compassionate support services for families during difficult times, helping them navigate the emotional journey with care and understanding.",
    },
  ];

  return (
    <section
      id="services"
      className="section-padding bg-white dark:bg-gray-900"
    >
      <div className="container-custom">
        <div className="text-center mb-12">
          <p className="text-beige-600 dark:text-beige-400 font-semibold mb-2 uppercase tracking-wide">
            Our Services
          </p>
          <h2 className="heading-secondary text-gray-900 dark:text-white">
            The services we offer are specifically designed to meet your needs.
          </h2>
          <p className="text-body text-gray-600 dark:text-gray-300 mt-4 max-w-3xl mx-auto">
            Arrowhead Hospice offers support for those facing one of life's
            greatest challenges—end-of-life. Our services include, but are not
            limited to:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="card bg-gradient-to-br from-beige-50 to-white dark:from-gray-800 dark:to-gray-850 border border-beige-200 dark:border-gray-700 group hover:border-beige-400 dark:hover:border-beige-600"
            >
              <div className="flex flex-col h-full">
                <div className="w-16 h-16 rounded-2xl bg-beige-100 dark:bg-beige-900 flex items-center justify-center mb-4 group-hover:bg-beige-600 dark:group-hover:bg-beige-600 transition-colors">
                  <service.icon className="w-8 h-8 text-beige-700 dark:text-beige-300 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 flex-1">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-beige-100 dark:bg-gray-800 rounded-2xl p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Who Qualifies for Hospice Care?
              </h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li className="flex items-start space-x-2">
                  <span className="text-beige-600 dark:text-beige-400 mt-1">
                    ✓
                  </span>
                  <span>Have a limited life expectancy</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-beige-600 dark:text-beige-400 mt-1">
                    ✓
                  </span>
                  <span>
                    Have a primary physician who will work with the hospice team
                  </span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-beige-600 dark:text-beige-400 mt-1">
                    ✓
                  </span>
                  <span>Accept palliative (comfort) care</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-beige-600 dark:text-beige-400 mt-1">
                    ✓
                  </span>
                  <span>
                    Have a responsible primary caregiver or agree to develop a
                    care plan if a primary caregiver is not available
                  </span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Service Availability
              </h3>
              <div className="bg-white dark:bg-gray-900 rounded-xl p-6">
                <p className="text-lg font-semibold text-beige-700 dark:text-beige-300 mb-2">
                  All Services Available
                </p>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  7 days a week (even on holidays)
                </p>
                <p className="text-lg font-semibold text-beige-700 dark:text-beige-300 mb-2">
                  24 Hour On-Call Nurse
                </p>
                <p className="text-gray-600 dark:text-gray-300">
                  Ready to assist you with your home care needs
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
