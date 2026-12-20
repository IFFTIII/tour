
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!isVisible) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      title="Scroll to top"
      className="
        fixed bottom-6 right-6 z-50
        flex h-12 w-12 items-center justify-center
        rounded-full
        border border-white/20
        bg-[#367F91] text-white
        shadow-lg shadow-[#14243D]/20
        transition-all duration-300
        hover:-translate-y-1 hover:bg-[#2D6F80]
        focus:outline-none focus-visible:ring-4
        focus-visible:ring-[#367F91]/30
        dark:border-slate-600
        dark:bg-[#14243D] dark:text-white
        dark:shadow-black/40
        dark:hover:bg-[#203954]
      "
    >
      <ArrowUp size={22} strokeWidth={2.5} />
    </button>
  );
}

export default ScrollToTopButton;
