"use client";
import { useState } from "react";

interface SoberDriverModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SoberDriverModal({
  isOpen,
  onClose,
}: SoberDriverModalProps) {
  const [carType, setCarType] = useState<"manual" | "automatic">("manual");
  const [pickupLocation, setPickupLocation] = useState("");
  const [destination, setDestination] = useState("");
  const [pickupTime, setPickupTime] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const phoneNumber = "250780289113";
    const message =
      `Hi! I'm interested in this service of Sober Driver\n\n` +
      `🚖 *Booking Details*\n` +
      `🚗 Car Type: ${carType === "manual" ? "Manual" : "Automatic"}\n` +
      `📍 Pick-up: ${pickupLocation}\n` +
      `🏁 Destination: ${destination}\n` +
      `🕐 Pick-up Time: ${pickupTime}\n` +
      `💰 Price: 10,000 RWF (No waiting charge)`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank");
    onClose();
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#f06521] to-[#d4541e] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🚖</span>
            <div>
              <h2 className="text-white font-bold text-lg">Sober Driver</h2>
              <p className="text-white/80 text-xs">Fill in your trip details</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white transition-colors w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/20"
          >
            ✕
          </button>
        </div>

        {/* Price Banner */}
        <div className="bg-green-50 border-b border-green-100 px-6 py-3 flex items-center gap-2">
          <span className="text-green-600 text-lg">💰</span>
          <div>
            <span className="font-bold text-green-700 text-base">10,000 RWF</span>
            <span className="text-green-600 text-sm ml-2">— No waiting charge</span>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          {/* Car Type */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              🚗 Type of Car
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setCarType("manual")}
                className={`py-3 px-4 rounded-xl border-2 text-sm font-medium transition-all duration-200 ${
                  carType === "manual"
                    ? "border-[#f06521] bg-[#f06521]/10 text-[#f06521]"
                    : "border-gray-200 text-gray-600 hover:border-gray-300"
                }`}
              >
                ⚙️ Manual
              </button>
              <button
                type="button"
                onClick={() => setCarType("automatic")}
                className={`py-3 px-4 rounded-xl border-2 text-sm font-medium transition-all duration-200 ${
                  carType === "automatic"
                    ? "border-[#f06521] bg-[#f06521]/10 text-[#f06521]"
                    : "border-gray-200 text-gray-600 hover:border-gray-300"
                }`}
              >
                🤖 Automatic
              </button>
            </div>
          </div>

          {/* Pick-up Location */}
          <div>
            <label
              htmlFor="pickup"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              📍 Pick-up Location
            </label>
            <input
              id="pickup"
              type="text"
              required
              placeholder="e.g. Kimironko, Kigali"
              value={pickupLocation}
              onChange={(e) => setPickupLocation(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#f06521]/40 focus:border-[#f06521] transition-all placeholder-gray-400"
            />
          </div>

          {/* Destination */}
          <div>
            <label
              htmlFor="destination"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              🏁 Destination
            </label>
            <input
              id="destination"
              type="text"
              required
              placeholder="e.g. Nyamirambo, Kigali"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#f06521]/40 focus:border-[#f06521] transition-all placeholder-gray-400"
            />
          </div>

          {/* Pick-up Time */}
          <div>
            <label
              htmlFor="pickupTime"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              🕐 Pick-up Time
            </label>
            <input
              id="pickupTime"
              type="datetime-local"
              required
              value={pickupTime}
              onChange={(e) => setPickupTime(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#f06521]/40 focus:border-[#f06521] transition-all text-gray-700"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl text-white font-semibold bg-[#f06521] hover:bg-[#d4541e] transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-[#f06521]/25 flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.569-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.309" />
            </svg>
            Send via WhatsApp
          </button>
        </form>
      </div>
    </div>
  );
}
