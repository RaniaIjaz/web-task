import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

const tags = ["Precision", "Practice", "Statistics"];
const features = [
  {
    title: "Know Your Yardages, Play More Confidently",
    description:
      "Turn your iPhone into a launch monitor and nail every club's true distance—no hardware, no hassle.",
    image: "/assets/Feature1.webp",
  },
  {
    title: "Practice Becomes a Game",
    description:
      "Transform your practice sessions into engaging challenges with real-time feedback and progress tracking.",
    image: "/assets/Feature2.webp",
  },
  {
    title: "Real Stats Without The Overwhelm",
    description:
      "Access professional-grade analytics with a simple, clean interface that focuses on what matters most.",
    image: "/assets/Feature3.webp",
  },
];

export default function FeaturesSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextFeature = () => {
    setActiveIndex((prev) => (prev + 1) % features.length);
  };

  const prevFeature = () => {
    setActiveIndex((prev) => (prev === 0 ? features.length - 1 : prev - 1));
  };

  const activeFeature = features[activeIndex];

  return (
    <section className="relative mx-1 my-8 overflow-hidden rounded-3xl bg-[#1F2F24] px-2 py-10 md:mx-5 md:py-28">
      <style>{`
        .slide-in {
          animation: slideIn 0.4s ease-out forwards;
        }
        .fade-in-delayed {
          animation: fadeIn 0.4s ease-out 0.2s forwards;
          opacity: 0;
        }
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>

      <div className="mx-auto mb-5 flex max-w-500 flex-col px-5 md:flex-row md:items-center md:justify-between lg:mb-16">
        <h2 className="text-center text-2xl font-bold text-white md:text-left md:text-3xl lg:text-5xl xl:w-150 xl:leading-relaxed">
          Distance Made Simple – Anywhere You Swing
        </h2>

        <button className="relative mt-3 flex w-fit items-center gap-2 rounded-xl border border-gray-200/80 bg-white py-2.5 pl-4 pr-16 text-base text-gray-800 transition hover:scale-105 md:mt-0 self-end">
          Download Now
          <span className="absolute right-0 flex h-11 w-11 items-center justify-center rounded-xl border-l border-l-gray-200/80 bg-gray-200">
            <ArrowUpRight size={20} color="gray" />
          </span>
        </button>
      </div>
      {/* For Desktop  */}
      <div className="mx-auto hidden max-w-500 px-3 xl:block">
        <div className="flex items-start gap-8">
          <div className="flex flex-1 rounded-2xl bg-white/10 p-8 shadow-lg min-h-100">
            <div
              key={`img-${activeIndex}`}
              className="slide-in flex shrink-0 items-center justify-center"
            >
              <img
                src={activeFeature.image}
                alt={activeFeature.title}
                className="h-auto w-80 rounded-xl xl:h-125 xl:w-auto"
              />
            </div>
            <div className="hidden flex-col justify-between pb-8 lg:flex">
              <div className="mt-20 flex gap-2">
                {tags.map((tag, index) => (
                  <span
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`cursor-pointer rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                      index === activeIndex
                        ? "border border-white/10 bg-white/10 text-white"
                        : "bg-[#26372B] text-white hover:bg-[#2f4034]"
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div key={`text-${activeIndex}`} className="fade-in-delayed">
                <h2 className="mb-2 text-[32px] font-medium text-white">
                  {activeFeature.title}
                </h2>
                <p className="mb-4 text-xl text-gray-300">
                  {activeFeature.description}
                </p>
              </div>
            </div>
          </div>
          {/* Side Cards */}
          <div className="flex flex-col justify-start gap-6">
            <div className="flex flex-col gap-6 xl:flex-row">
              {features.map((feature, index) => {
                if (index === activeIndex) return null;
                return (
                  <div
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className="flex cursor-pointer items-center justify-center rounded-2xl border border-gray-700 bg-black/35 opacity-80 transition-all hover:opacity-100"
                  >
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="h-90 w-40 rounded-xl opacity-50 blur-[1px] transition-all hover:opacity-70 hover:blur-none xl:w-56"
                    />
                  </div>
                );
              })}
            </div>

            <div className="ml-4 flex flex-row items-start justify-start gap-4">
              <button
                onClick={prevFeature}
                className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 text-white shadow transition hover:scale-105 hover:bg-green-500"
              >
                <ArrowLeft size={22} />
              </button>
              <button
                onClick={nextFeature}
                className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 text-white shadow transition hover:scale-105 hover:bg-green-500"
              >
                <ArrowRight size={22} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/*For Mobile view*/}
      <div className="mt-10 px-5 xl:hidden">
        <div className="flex flex-col items-center gap-4">
          <div className="flex justify-start gap-1 sm:justify-center">
            {tags.map((tag, index) => (
              <span
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                  index === activeIndex
                    ? "border border-white/10 bg-white/10 text-white"
                    : "bg-[#26372B] text-white hover:bg-[#2f4034]"
                }`}
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="relative flex w-full items-center justify-center">
            <div className="relative flex items-end justify-center gap-3">
              <div
                className="cursor-pointer rounded-2xl bg-white/10 shadow-lg"
                onClick={prevFeature}
              >
                <img
                  src={
                    features[
                      activeIndex === 0 ? features.length - 1 : activeIndex - 1
                    ].image
                  }
                  alt="Previous"
                  className="h-auto w-28 rounded-xl opacity-70 sm:w-32"
                />
              </div>
              {/* Currently active feature */}
              <div
                key={`mobile-img-${activeIndex}`}
                className="slide-in relative rounded-2xl bg-white/10 shadow-lg"
              >
                <img
                  src={activeFeature.image}
                  alt={activeFeature.title}
                  className="h-auto w-44 rounded-xl sm:w-48 md:w-60"
                />
                {/* Dot indicators */}
                <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
                  {features.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveIndex(index)}
                      className={`h-2 w-2 rounded-full transition-all ${
                        activeIndex === index
                          ? "scale-125 bg-white"
                          : "bg-white/50"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div
                className="cursor-pointer rounded-2xl bg-white/10 shadow-lg"
                onClick={nextFeature}
              >
                <img
                  src={features[(activeIndex + 1) % features.length].image}
                  alt="Next"
                  className="h-auto w-28 rounded-xl opacity-70 sm:w-32"
                />
              </div>
            </div>
          </div>

          <div className="mt-3 flex justify-center gap-4">
            <button
              onClick={prevFeature}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white shadow transition hover:scale-105 hover:bg-green-500"
            >
              <ArrowLeft size={20} />
            </button>
            <button
              onClick={nextFeature}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white shadow transition hover:scale-105 hover:bg-green-500"
            >
              <ArrowRight size={20} />
            </button>
          </div>

          <div
            key={`mobile-text-${activeIndex}`}
            className="fade-in-delayed mt-4 flex flex-col items-center gap-2 sm:mx-auto"
          >
            <h3 className="text-center text-lg font-medium text-white sm:text-xl md:text-3xl lg:text-4xl">
              {activeFeature.title}
            </h3>
            <p className="text-center text-sm text-gray-300 sm:text-base md:text-xl lg:text-2xl">
              {activeFeature.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
