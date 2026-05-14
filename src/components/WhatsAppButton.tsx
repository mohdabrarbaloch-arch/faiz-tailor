"use client";
import { MessageCircle } from "@/components/Icons";

const PHONE_NUMBER = "923152267487"; // Faiz ka number

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${PHONE_NUMBER}?text=Hi%20Faiz!%20I%20want%20to%20inquire%20about%20your%20products.`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 rounded-full shadow-lg flex items-center justify-center hover:bg-green-600 hover:scale-110 transition-all duration-300 animate-bounce"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-7 h-7 text-white" />
    </a>
  );
}
