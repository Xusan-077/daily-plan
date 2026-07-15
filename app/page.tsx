"use client";

import React, { useState } from "react";

// Tip ta'riflari
interface Stat {
  num: string;
  lbl: string;
}

interface ScheduleItem {
  t: string;
  type: "meal" | "study" | "gym" | "rest" | "travel";
  title: string;
  badge?: string;
  note?: string;
  meal?: string;
}

interface DayData {
  stats: Stat[];
  items: ScheduleItem[];
}

interface Days {
  odd: DayData;
  even: DayData;
}

// Vilkacha (Fork) SVG belgisi
const ForkIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#7cc47f"
    strokeWidth="2"
    className="flex-shrink-0 mt-[2px]"
  >
    <path d="M18 2v20M6 2v6a2 2 0 002 2h0a2 2 0 002-2V2M6 2v20M14 2v10a2 2 0 002 2h2" />
  </svg>
);

const scheduleData: Days = {
  odd: {
    stats: [
      { num: "2h", lbl: "IELTS" },
      { num: "2h", lbl: "Math HW" },
      { num: "8h", lbl: "Uyqu" },
    ],
    items: [
      {
        t: "06:30",
        type: "meal",
        title: "Uyg'onish + Nonushta",
        meal: "3 tuxum oqi + 1 butun tuxum, 50g afisanka, 1/2 banan",
      },
      {
        t: "07:00–09:00",
        type: "study",
        title: "IELTS tayyorgarlik",
        badge: "2 SOAT",
        note: "Writing/Reading/Listening aylanma tartibda",
      },
      {
        t: "09:00–10:00",
        type: "travel",
        title: "Minorga yo'l",
        note: "Yo'lda IELTS lug'at (vocab) qaytarish",
      },
      {
        t: "10:00–12:00",
        type: "study",
        title: "Matematika darsi",
        badge: "GRANT EDU",
        note: "Minor markazida",
      },
      { t: "12:00–13:00", type: "travel", title: "Uyga qaytish yo'li" },
      {
        t: "13:00–13:30",
        type: "meal",
        title: "Tushlik",
        meal: "150g tovuq file + 150g guruch",
      },
      {
        t: "13:30–15:00",
        type: "study",
        title: "EduMRX",
        badge: "1.5 SOAT",
        note: "Loyiha vaqti qisqartirildi",
      },
      {
        t: "15:00–17:00",
        type: "study",
        title: "Matematika uy ishi",
        badge: "2 SOAT",
        note: "Dars hali yodda bo'lgan paytda mustahkamlash",
      },
      {
        t: "17:00–17:15",
        type: "meal",
        title: "Peregruzka",
        meal: "250g qaynatilgan mol go'shti",
      },
      {
        t: "17:15–18:00",
        type: "travel",
        title: "Tayyorgarlik + Inter'ga yo'l",
        note: "Chiqish vaqti: 18:00",
      },
      {
        t: "18:30–20:00",
        type: "study",
        title: "English darsi",
        badge: "INTERNATIONAL SCHOOL",
        note: "90 daqiqa",
      },
      { t: "20:00–20:30", type: "travel", title: "Uyga qaytish yo'li" },
      {
        t: "20:30–21:00",
        type: "meal",
        title: "Kechki ovqat",
        meal: "250g tovuq file + sabzavot salat",
      },
      {
        t: "21:00",
        type: "meal",
        title: "Protein + meva",
        meal: "1 portsiya protein, 1 ta yashil olma",
      },
      {
        t: "21:00–22:00",
        type: "rest",
        title: "CS2 / Dam olish",
        badge: "FREE TIME",
      },
      { t: "22:00–22:20", type: "rest", title: "Dush + tayyorgarlik" },
      {
        t: "22:20–22:30",
        type: "rest",
        title: "Kitob o'qish / ertangi kunni rejalashtirish",
        note: "Ekrandan uzoqda, uyqu sifatini oshiradi",
      },
      { t: "22:30", type: "rest", title: "Uxlash", badge: "LIGHTS OUT" },
    ],
  },
  even: {
    stats: [
      { num: "2h", lbl: "IELTS" },
      { num: "2.5h", lbl: "Zal+Basseyn" },
      { num: "8h", lbl: "Uyqu" },
    ],
    items: [
      {
        t: "06:30",
        type: "meal",
        title: "Uyg'onish + Nonushta",
        meal: "3 tuxum oqi + 1 butun tuxum, 50g afisanka, 1/2 banan",
      },
      {
        t: "07:00–09:00",
        type: "study",
        title: "IELTS tayyorgarlik",
        badge: "2 SOAT",
        note: "Writing/Reading/Listening aylanma tartibda",
      },
      { t: "09:00–12:00", type: "study", title: "EduMRX", badge: "3 SOAT" },
      {
        t: "12:00–12:20",
        type: "rest",
        title: "Tanaffus",
        note: "Choy, cho'zilish (stretching)",
      },
      {
        t: "13:00–13:30",
        type: "meal",
        title: "Tushlik",
        meal: "150g tovuq file + 150g guruch",
      },
      {
        t: "13:30–16:00",
        type: "study",
        title: "EduMRX",
        badge: "2.5 SOAT",
        note: "Loyiha vaqti qisqartirildi",
      },
      {
        t: "16:00–16:15",
        type: "meal",
        title: "Peregruzka",
        meal: "250g qaynatilgan mol go'shti",
        note: "Mashqdan oldingi asosiy energiya manbai",
      },
      {
        t: "16:15–17:30",
        type: "rest",
        title: "Erkin vaqt / xonani tartibga solish",
        badge: "ERKIN",
      },
      { t: "17:30–18:00", type: "travel", title: "Zalga yo'l" },
      {
        t: "18:00–19:30",
        type: "gym",
        title: "Workout (trenyor bilan)",
        badge: "ZAL",
        note: "Faqat suv iching",
      },
      {
        t: "19:30–20:30",
        type: "gym",
        title: "Basseyn",
        badge: "SWIMMING",
        note: "Faqat suv iching",
      },
      { t: "20:30–21:00", type: "travel", title: "Uyga qaytish yo'li" },
      {
        t: "21:00–21:20",
        type: "meal",
        title: "Kechki ovqat",
        meal: "250g tovuq file + sabzavot salat",
      },
      {
        t: "21:20",
        type: "meal",
        title: "Protein + meva",
        meal: "1 portsiya protein, 1 ta yashil olma",
      },
      {
        t: "21:20–21:40",
        type: "rest",
        title: "Cho'zilish (stretching)",
        note: "Mushak tiklanishini tezlashtiradi, ertangi og'riqni kamaytiradi",
      },
      {
        t: "21:40–22:15",
        type: "rest",
        title: "CS2 / Dam olish",
        badge: "FREE TIME",
      },
      { t: "22:15–22:30", type: "rest", title: "Dush + uxlashga tayyorgarlik" },
      { t: "22:30", type: "rest", title: "Uxlash", badge: "LIGHTS OUT" },
    ],
  },
};

export default function DailyRoutine() {
  const [activeTab, setActiveTab] = useState<"odd" | "even">("odd");
  const activeData = scheduleData[activeTab];

  const getDotStyles = (type: string) => {
    switch (type) {
      case "meal":
        return "border-[#7cc47f] bg-[#7cc47f]";
      case "study":
        return "border-[#5aa9e6] bg-[#5aa9e6]";
      case "gym":
        return "border-[#f77d2a] bg-[#f77d2a]";
      case "rest":
        return "border-[#a06adf] bg-[#a06adf]";
      case "travel":
      default:
        return "border-[#565b66] bg-[#0b0c0e]";
    }
  };

  return (
    <div className="relative min-height-[100vh] bg-[#0b0c0e] text-[#eceef1] font-sans px-4 py-8 pb-20 overflow-x-hidden selection:bg-[#f77d2a] selection:text-black">
      {/* Background radial-gradients */}
      <div className="fixed -top-[20%] -right-[10%] w-[600px] h-[600px] bg-[radial-gradient(circle,_rgba(247,125,42,0.10)_0%,_transparent_70%)] pointer-events-none z-0" />
      <div className="fixed -bottom-[20%] -left-[10%] w-[500px] h-[500px] bg-[radial-gradient(circle,_rgba(90,169,230,0.06)_0%,_transparent_70%)] pointer-events-none z-0" />

      {/* Main Container */}
      <div className="relative max-w-[720px] mx-auto z-10">
        {/* Header */}
        <header className="mb-7">
          <div className="font-mono text-[11px] tracking-[3px] uppercase text-[#f77d2a] mb-2">
            Xusan · Shaxsiy jadval
          </div>
          <h1 className="font-bebas text-[42px] sm:text-[56px] leading-[0.95] tracking-[1px] text-[#eceef1] uppercase">
            KUNLIK
            <br />
            <span className="text-[#f77d2a]">REJIM.</span>
          </h1>
          <p className="text-[#8b909c] text-sm mt-2 max-w-[480px]">
            O'qish, ish, sport va oziqlanish — bitta tizimda. Toq va juft kunlar
            uchun alohida rejalashtirilgan.
          </p>
        </header>

        {/* Tabs */}
        <div className="flex gap-2 my-7 bg-[#131519] p-[6px] rounded-[14px] border border-[#23262d]">
          <button
            onClick={() => setActiveTab("odd")}
            className={`flex-1 text-center py-3 px-[10px] rounded-[10px] cursor-pointer font-bold text-sm transition-all duration-250 ease-in-out select-none focus:outline-none ${
              activeTab === "odd"
                ? "bg-[#f77d2a] text-[#14100c]"
                : "text-[#8b909c] hover:text-[#eceef1]"
            }`}
          >
            TOQ KUNLAR
            <span
              className={`block font-mono text-[10px] font-normal tracking-[1px] uppercase mt-[2px] opacity-70 ${
                activeTab === "odd" ? "text-[#3a2410]" : "text-[#8b909c]"
              }`}
            >
              Math + English
            </span>
          </button>
          <button
            onClick={() => setActiveTab("even")}
            className={`flex-1 text-center py-3 px-[10px] rounded-[10px] cursor-pointer font-bold text-sm transition-all duration-250 ease-in-out select-none focus:outline-none ${
              activeTab === "even"
                ? "bg-[#f77d2a] text-[#14100c]"
                : "text-[#8b909c] hover:text-[#eceef1]"
            }`}
          >
            JUFT KUNLAR
            <span
              className={`block font-mono text-[10px] font-normal tracking-[1px] uppercase mt-[2px] opacity-70 ${
                activeTab === "even" ? "text-[#3a2410]" : "text-[#8b909c]"
              }`}
            >
              Zal + Basseyn
            </span>
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-2 sm:gap-[10px] mb-7">
          {activeData.stats.map((stat, i) => (
            <div
              key={i}
              className="bg-[#16181d] border border-[#23262d] rounded-xl p-[14px_12px]"
            >
              <div className="font-bebas text-2xl sm:text-[28px] text-[#f77d2a] leading-none">
                {stat.num}
              </div>
              <div className="text-[11px] text-[#8b909c] mt-1">{stat.lbl}</div>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="relative pl-7 before:content-[''] before:absolute before:left-[6px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-[#a8531c] before:to-[#23262d] before:to-90%">
          {activeData.items.map((item, i) => (
            <div
              key={`${activeTab}-${i}`}
              className="relative pb-[18px] last:pb-0 opacity-0 translate-y-2 animate-[rise_0.5s_ease_forwards]"
              style={{ animationDelay: `${i * 0.04}s` }}
            >
              {/* Timeline Dot */}
              <div
                className={`absolute -left-[28px] top-1 w-[14px] h-[14px] rounded-full border-2 z-10 ${getDotStyles(item.type)}`}
              />

              {/* Card */}
              <div className="bg-[#16181d] border border-[#23262d] rounded-[14px] p-[14px_16px] transition-all duration-200 ease-in-out hover:border-[#a8531c] hover:translate-x-[2px]">
                <div className="flex items-baseline justify-between gap-[10px] mb-1">
                  <span className="font-mono text-[13px] text-[#f77d2a] font-bold whitespace-nowrap">
                    {item.t}
                  </span>
                  {item.badge && (
                    <span className="font-mono text-[9px] tracking-[1px] uppercase p-[3px_8px] rounded-[20px] text-[#8b909c] bg-[#131519] border border-[#23262d]">
                      {item.badge}
                    </span>
                  )}
                </div>

                <div className="text-[15px] font-bold text-[#eceef1]">
                  {item.title}
                </div>

                {item.meal && (
                  <div className="text-[13px] text-[#8b909c] mt-[6px] pt-[6px] border-t border-dashed border-[#23262d] flex gap-[6px] items-start">
                    <ForkIcon />
                    <span>{item.meal}</span>
                  </div>
                )}

                {item.note && (
                  <div className="text-xs text-[#565b66] mt-[6px] italic">
                    {item.note}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Legend / Dot Indicators */}
        <div className="flex flex-wrap gap-[14px] mt-[30px] pt-5 border-t border-[#23262d]">
          <div className="flex items-center gap-[6px] text-xs text-[#8b909c]">
            <span className="w-[9px] h-[9px] rounded-full bg-[#7cc47f]" />
            Ovqat
          </div>
          <div className="flex items-center gap-[6px] text-xs text-[#8b909c]">
            <span className="w-[9px] h-[9px] rounded-full bg-[#5aa9e6]" />
            O'qish / Ish
          </div>
          <div className="flex items-center gap-[6px] text-xs text-[#8b909c]">
            <span className="w-[9px] h-[9px] rounded-full bg-[#f77d2a]" />
            Sport
          </div>
          <div className="flex items-center gap-[6px] text-xs text-[#8b909c]">
            <span className="w-[9px] h-[9px] rounded-full bg-[#a06adf]" />
            Dam olish / CS2
          </div>
          <div className="flex items-center gap-[6px] text-xs text-[#8b909c]">
            <span className="w-[9px] h-[9px] rounded-full border-2 border-[#565b66] bg-[#0b0c0e]" />
            Yo'l
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-8 text-center text-[11px] text-[#565b66] font-mono uppercase tracking-[1px]">
          SOG'LOM TARTIB — HAR KUN BIR XIL INTIZOM
        </footer>
      </div>

      {/* Global CSS Injecting for Custom Font Styling & Custom Keyframes */}
      <style jsx global>{`
        @keyframes rise {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .font-bebas {
          font-family: "Bebas Neue", sans-serif;
        }
      `}</style>
    </div>
  );
}
