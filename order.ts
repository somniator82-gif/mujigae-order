@import "tailwindcss";

@layer base {
  body {
    font-family: "Pretendard", "Noto Sans KR", -apple-system, BlinkMacSystemFont, system-ui, Roboto, sans-serif;
    background-color: #F7F1E7;
    color: #292929;
    -webkit-tap-highlight-color: transparent;
  }

  h1, h2, h3, .font-japanese {
    font-family: "Shippori Mincho", "Pretendard", serif;
  }
}

/* Custom Japanese Retro Color Utilities */
.bg-cream { background-color: #F7F1E7; }
.bg-wood { background-color: #8A5A3B; }
.bg-darkgreen { background-color: #214E3A; }
.bg-orange-warm { background-color: #D97841; }
.bg-charcoal { background-color: #292929; }

.text-wood { color: #8A5A3B; }
.text-darkgreen { color: #214E3A; }
.text-orange-warm { color: #D97841; }
.text-charcoal { color: #292929; }

.border-wood { border-color: #8A5A3B; }
.border-darkgreen { border-color: #214E3A; }
.border-cream { border-color: #E8DEC8; }

/* Custom Scrollbar for horizontal categories */
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

/* Smooth mobile touch scrolling */
.smooth-scroll {
  -webkit-overflow-scrolling: touch;
}

/* Soft retro shadow */
.shadow-retro {
  box-shadow: 0 4px 20px -2px rgba(138, 90, 59, 0.08), 0 2px 6px -1px rgba(33, 78, 58, 0.05);
}

.shadow-retro-lg {
  box-shadow: 0 10px 30px -4px rgba(41, 41, 41, 0.12), 0 4px 10px -2px rgba(138, 90, 59, 0.08);
}
