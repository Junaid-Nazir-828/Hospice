"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, Loader2 } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({
          type: "success",
          message: "Thank you for contacting us! We will get back to you soon.",
        });
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus({
          type: "error",
          message: data.message || "Something went wrong. Please try again.",
        });
      }
    } catch (error) {
      setStatus({
        type: "error",
        message: "Failed to send message. Please try again later.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Address",
      content: "303 N Glenoaks Blvd #224, Burbank, CA 91502",
    },
    {
      icon: Mail,
      title: "Email",
      content: "businessrelations@newsunrisestaffing.org",
      link: "mailto:businessrelations@newsunrisestaffing.org",
    },
    {
      icon: Phone,
      title: "Phone",
      content: "747-609-3201",
      link: "tel:747-609-3201",
    },
  ];

  return (
    <section
      id="contact"
      className="section-padding bg-gradient-to-br from-beige-50 via-white to-beige-100 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800"
    >
      <div className="container-custom">
        <div className="text-center mb-12">
          <p className="text-beige-600 dark:text-beige-400 font-semibold mb-2 uppercase tracking-wide">
            Contact Us
          </p>
          <h2 className="heading-secondary text-gray-900 dark:text-white">
            Get in Touch
          </h2>
          <p className="text-body text-gray-600 dark:text-gray-300 mt-4 max-w-3xl mx-auto">
            If you've decided hospice care can help you and your family, getting
            started is easy. We want to make it easy to get answers to your
            questions or talk to someone about your needs and concerns.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Contact Information
              </h3>
              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-xl bg-beige-100 dark:bg-beige-900 flex items-center justify-center">
                        <item.icon className="w-6 h-6 text-beige-700 dark:text-beige-300" />
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1">
                        {item.title}
                      </p>
                      {item.link ? (
                        <a
                          href={item.link}
                          className="text-gray-900 dark:text-white hover:text-beige-600 dark:hover:text-beige-400 transition-colors"
                        >
                          {item.content}
                        </a>
                      ) : (
                        <p className="text-gray-900 dark:text-white">
                          {item.content}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-beige-200 dark:border-gray-700">
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Office Hours
              </h4>
              <div className="space-y-2 text-gray-600 dark:text-gray-300">
                <p className="flex justify-between">
                  <span className="font-semibold">Monday - Friday:</span>
                  <span>10:00 AM - 4:00 PM</span>
                </p>
                <p className="text-sm text-beige-600 dark:text-beige-400 mt-4">
                  On-call services available during non-office hours, weekends &
                  holidays
                </p>
              </div>
            </div>

            <div className="bg-beige-100 dark:bg-gray-800 rounded-xl p-6">
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                We Accept
              </h4>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-beige-600"></span>
                  <span>Medi-Cal</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-beige-600"></span>
                  <span>Medicare</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-beige-600"></span>
                  <span>Private Insurance</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-beige-200 dark:border-gray-700">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Send us a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-beige-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-beige-500 dark:focus:ring-beige-600 focus:border-transparent transition-all"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-beige-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-beige-500 dark:focus:ring-beige-600 focus:border-transparent transition-all"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  className="w-full px-4 py-3 rounded-lg border border-beige-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-beige-500 dark:focus:ring-beige-600 focus:border-transparent transition-all resize-none"
                  placeholder="Write your message here..."
                ></textarea>
              </div>

              {status.message && (
                <div
                  className={`p-4 rounded-lg ${
                    status.type === "success"
                      ? "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200"
                      : "bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200"
                  }`}
                >
                  {status.message}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full btn-primary bg-beige-600 hover:bg-beige-700 text-white flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
