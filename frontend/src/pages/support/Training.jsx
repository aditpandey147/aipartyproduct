// frontend/src/pages/support/Training.jsx
import React, { useState, useRef, useEffect } from "react";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import videoThumbnail from "../../assets/video-thumbnail.png";
import {
  Play,
  BookOpen,
  Search,
  X,
  ChevronDown,
  ChevronUp,
  FolderOpen,
  Video,
  MessageCircle,
  HelpCircle,
  ArrowRight,
  Rocket,
  Headphones,
  PlayCircle,
} from "lucide-react";

// ================================================================
// 🎨 THEME
// ================================================================
const C = {
  mainBg: "#F7F3FF",
  card: "#FFFFFF",
  cardSecondary: "#F3EAFF",
  input: "#FFFFFF",
  gold: "#8E15E5",
  goldHover: "#CB0A91",
  darkGold: "#4E118C",
  cyan: "#CB0A91",
  heading: "#4E118C",
  secondary: "#584985",
  muted: "#81758F",
  border: "#E7DAF5",
  goldGradient:
    "linear-gradient(110deg, #D634EF 0%, #8E15E5 50%, #4D00AF 100%)",
};

// ================================================================
// 🎬 VIDEO CONFIG
// Google Drive file — must be shared as "Anyone with the link can view"
// Example: https://drive.google.com/file/d/FILE_ID/preview
// ================================================================
const VIDEO_URL =
  import.meta.env.VITE_TRAINING_VIDEO_URL ||
  "https://drive.google.com/file/d/1dNL9XPfiSur4fdbsicH93Jtw64wt7PSI/preview";

const Training = () => {
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [thumbnailError, setThumbnailError] = useState(false);
  const faqContainerRef = useRef(null);

  // ================================================================
  // FAQ DATA — AI Party Product Factory
  // ================================================================
  const faqs = [
    {
      id: 1,
      category: "Getting Started",
      question: "What is AI Party Product Factory?",
      answer:
        "AI Party Product Factory is an AI-powered platform for creating digital party invitations, decorations, games, favor products, planning kits, table printables and photo booth kits. Choose a product, customize your details, generate your design and download it.",
      icon: "🎉",
    },
    {
      id: 2,
      category: "Getting Started",
      question: "How do I create my first party product?",
      answer:
        "Open your Dashboard and click Quick Create, or visit Party Product Studio. Choose a category and product type, complete the customization form, select your design settings and click Generate. Review your result before downloading.",
      icon: "🚀",
    },
    {
      id: 3,
      category: "Getting Started",
      question: "Do I need graphic design experience?",
      answer:
        "No. The platform provides templates and guided customization forms to help beginners create party products. You should always review the finished design before printing or publishing it.",
      icon: "🎨",
    },
    {
      id: 4,
      category: "Getting Started",
      question: "How long does AI generation take?",
      answer:
        "Generation time depends on the product, AI service availability and current demand. Keep the generation page open until your result is ready.",
      icon: "⏱️",
    },
    {
      id: 5,
      category: "Getting Started",
      question: "What occasions can I create products for?",
      answer:
        "Create products for birthdays, weddings, baby showers, graduations, Halloween, Thanksgiving, Christmas, New Year, and other celebrations. Available options depend on the selected product type.",
      icon: "🎈",
    },
    {
      id: 6,
      category: "Product Creation",
      question: "What types of party products can I create?",
      answer:
        "Choose from seven categories: Party Invitations, Party Decorations, Party Games & Activities, Party Favor Products, Party Planning Kits, Party Table Printables and Party Photo Booth Kits.",
      icon: "📦",
    },
    {
      id: 7,
      category: "Product Creation",
      question: "How do I customize my design?",
      answer:
        "Select a product in Party Product Studio and enter its details in the customization form. Depending on the product, you can choose design style, colors, dimensions, theme and personalized text.",
      icon: "✨",
    },
    {
      id: 8,
      category: "Product Creation",
      question: "Can I create birthday and wedding invitations?",
      answer:
        "Yes. Select Party Invitations and choose your preferred invitation type. Fill in the event details, select your design settings and generate your invitation.",
      icon: "💌",
    },
    {
      id: 9,
      category: "Product Creation",
      question: "Can I create games and wedding checklists?",
      answer:
        "Yes. Explore Party Games & Activities for bingo, trivia and scavenger hunts, or Party Planning Kits for event planning resources and checklists.",
      icon: "🎲",
    },
    {
      id: 10,
      category: "Product Creation",
      question: "What download formats are available?",
      answer:
        "Products can be exported as images or PDFs depending on the selected product type. Check the available format in the studio and preview your result before downloading.",
      icon: "📄",
    },
    {
      id: 11,
      category: "Product Creation",
      question: "Can I create another version of a product?",
      answer:
        "Yes. Return to the studio, adjust your customization details and generate another version, subject to your available AI credits and plan limits.",
      icon: "🔄",
    },
    {
      id: 12,
      category: "Studios & Tools",
      question: "How does the Product Ideas Finder work?",
      answer:
        "Enter a topic such as Birthday Party and click Find to explore AI-suggested, market-focused product ideas. These suggestions are not guaranteed sales figures or verified marketplace demand. Click Generate with AI to start creating a suggested product.",
      icon: "💡",
    },
    {
      id: 13,
      category: "Studios & Tools",
      question: "How do I use Trending Templates?",
      answer:
        "Browse the Trending Templates on your Dashboard and select a design you like. Use its available preset details to get started, then customize the product for your occasion.",
      icon: "⚡",
    },
    {
      id: 14,
      category: "Studios & Tools",
      question: "What is the Party Kit Builder?",
      answer:
        "Select products you have already created, enter a name for your party kit and click Generate Kit to package the selected files into a downloadable bundle. Access depends on your plan.",
      icon: "🎁",
    },
    {
      id: 15,
      category: "Studios & Tools",
      question: "What is the AI Sales Kit?",
      answer:
        "The AI Sales Kit helps eligible users prepare product listing titles, descriptions, tags and other selling resources. Review all generated content before using it in your store.",
      icon: "🛒",
    },
    {
      id: 16,
      category: "Studios & Tools",
      question: "What is the Publishing Hub?",
      answer:
        "The Publishing Hub provides guidance for preparing and listing digital products on marketplaces such as Etsy, Gumroad and Payhip. You are responsible for creating your listings and following each marketplace's requirements.",
      icon: "🌐",
    },
    {
      id: 17,
      category: "DFY Party Products",
      question: "What are DFY Party Products?",
      answer:
        "Done-for-you party products are pre-designed digital assets available through eligible DFY plans. Download the included resources without generating each design from scratch.",
      icon: "📦",
    },
    {
      id: 18,
      category: "DFY Party Products",
      question: "Which categories are included in DFY packs?",
      answer:
        "DFY collections may include invitations, decorations, games, favor products, planning kits, table printables and photo booth kits. Check your purchased pack for its exact contents.",
      icon: "📚",
    },
    {
      id: 19,
      category: "DFY Party Products",
      question: "Can I sell or rebrand DFY products?",
      answer:
        "Your rights depend on the license included with your purchased pack. Review the commercial-use and reseller terms before selling, modifying or redistributing any included assets.",
      icon: "💼",
    },
    {
      id: 20,
      category: "Plans & Pricing",
      question: "What plans are available?",
      answer:
        "The Front-End starts at $12. Optional upgrades include Turbo, Unlimited Silver and Gold, Premium Party Design Studio, AI Party Business Studio, AI Party Bundle Empire, Party Creator Lite Max, AI Party Traffic Max, DFY Silver and Gold, Agency and Reseller licenses. Check your upgrade page for current prices and included features.",
      icon: "💎",
    },
    {
      id: 21,
      category: "Plans & Pricing",
      question: "Can I upgrade my plan later?",
      answer:
        "Visit the available upgrade offers in your account to review additional features and purchase an eligible upgrade. Contact support if your purchased access does not appear.",
      icon: "⬆️",
    },
    {
      id: 22,
      category: "Plans & Pricing",
      question: "Are AI generations unlimited?",
      answer:
        "Generation credits and limits depend on your purchased plan. Unlimited plans are subject to their applicable usage terms. Check your account for available credits and plan details.",
      icon: "♾️",
    },
    {
      id: 23,
      category: "Plans & Pricing",
      question: "How do I request a refund?",
      answer:
        "Contact support@albinolabs.com with your purchase email and order ID. Refund eligibility is determined by the terms of your purchased offer and payment platform.",
      icon: "💳",
    },
    {
      id: 24,
      category: "General",
      question: "Can I sell my generated products online?",
      answer:
        "You can prepare eligible generated products for sale on Etsy, Gumroad, Payhip and other platforms, subject to your commercial-use license, marketplace policies and third-party intellectual property rights. Sales are not guaranteed.",
      icon: "🛍️",
    },
    {
      id: 25,
      category: "General",
      question: "How do I contact support?",
      answer:
        "Visit the Support page in your dashboard or email support@albinolabs.com. Include your purchase email and a clear description of the issue. Never share your password.",
      icon: "📧",
    },
    {
      id: 26,
      category: "General",
      question: "How do I change or reset my password?",
      answer:
        "Use the password change option in your account settings if available, or follow the password reset option on the login page. Contact support if you cannot access your account.",
      icon: "🔐",
    },
  ];

  const categories = ["all", ...new Set(faqs.map((faq) => faq.category))];

  const filteredFaqs = faqs.filter((faq) => {
    const matchesSearch =
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const groupedFaqs = filteredFaqs.reduce((acc, faq) => {
    if (!acc[faq.category]) acc[faq.category] = [];
    acc[faq.category].push(faq);
    return acc;
  }, {});

  const categoryCounts = faqs.reduce((acc, faq) => {
    acc[faq.category] = (acc[faq.category] || 0) + 1;
    return acc;
  }, {});

  useEffect(() => {
    const container = faqContainerRef.current;
    if (!container) return;
    const handleScroll = () => setShowScrollTop(container.scrollTop > 400);
    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleFaq = (id) => setExpandedFaq(expandedFaq === id ? null : id);

  const scrollToTop = () =>
    faqContainerRef.current?.scrollTo({ top: 0, behavior: "smooth" });

  // ✅ FIX: always allow play (no VIDEO_ID guard)
  const handlePlayVideo = () => setIsVideoPlaying(true);

  return (
    <div className="flex h-screen" style={{ background: C.mainBg }}>
      <Sidebar />
      <div className="flex-1 ml-0 md:ml-[18rem] flex flex-col overflow-hidden">
        <Navbar />

        <div
          className="flex-1 overflow-y-auto custom-scroll"
          ref={faqContainerRef}
        >
          <div className="max-w-7xl mx-auto px-4 md:px-6 py-6">
            {/* ===== HEADER ===== */}
            <div className="mb-6">
              <h1
                className="font-sans text-2xl md:text-3xl font-bold flex items-center gap-3"
                style={{ color: C.heading }}
              >
                <BookOpen size={28} style={{ color: C.gold }} />
                Training Center
              </h1>
              <p className="text-sm mt-1" style={{ color: C.secondary }}>
                Learn how to create, bundle and publish digital party products
              </p>
            </div>

            {/* ===== TWO COLUMN LAYOUT ===== */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* ===== LEFT COLUMN ===== */}
              <div className="lg:col-span-2 space-y-6">
                {/* ===== Video Section ===== */}
                <div
                  className="rounded-2xl overflow-hidden"
                  style={{
                    background: C.card,
                    border: `1px solid ${C.border}`,
                    boxShadow: "0 4px 20px rgba(78,17,140,.08)",
                  }}
                >
                  <div
                    className="px-6 py-4"
                    style={{ background: C.goldGradient }}
                  >
                    <div className="flex items-center gap-2">
                      <Video size={20} style={{ color: "#FFFFFF" }} />
                      <h2
                        className="text-lg font-bold"
                        style={{ color: "#FFFFFF" }}
                      >
                        Demo Video
                      </h2>
                    </div>
                    <p
                      className="text-sm"
                      style={{ color: "#FFFFFF", opacity: 0.75 }}
                    >
                      Discover how AI Party Product Factory works
                    </p>
                  </div>

                  <div className="p-4 md:p-6">
                    <div
                      className="relative aspect-video rounded-xl overflow-hidden shadow-lg group"
                      style={{
                        background: C.cardSecondary,
                        border: `1px solid ${C.border}`,
                      }}
                    >
                      {!isVideoPlaying ? (
                        <>
                          {!thumbnailError && (
                            <img
                              src={videoThumbnail}
                              alt="Demo Video Thumbnail"
                              className="absolute inset-0 w-full h-full object-cover"
                              onError={() => setThumbnailError(true)}
                            />
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

                          <button
                            onClick={handlePlayVideo}
                            aria-label="Play demo video"
                            className="absolute inset-0 flex items-center justify-center cursor-pointer group"
                          >
                            <div className="relative">
                              <div
                                className="absolute inset-0 rounded-full animate-ping"
                                style={{ background: "rgba(142,21,229,.35)" }}
                              ></div>
                              <div
                                className="relative w-20 h-20 md:w-28 md:h-28 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shadow-2xl"
                                style={{
                                  background: "rgba(255,255,255,.15)",
                                  backdropFilter: "blur(6px)",
                                  border: "2px solid rgba(255,255,255,.3)",
                                }}
                              >
                                <div
                                  className="w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center shadow-lg transition"
                                  style={{ background: C.goldGradient }}
                                >
                                  <Play
                                    size={28}
                                    style={{ color: "#FFFFFF" }}
                                    className="ml-1"
                                  />
                                </div>
                              </div>
                            </div>
                          </button>

                          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none">
                            <p
                              className="font-semibold text-sm flex items-center gap-2"
                              style={{ color: "#FFFFFF" }}
                            >
                              <PlayCircle
                                size={16}
                                style={{ color: "#E8B5FF" }}
                              />
                              Watch Demo Video
                            </p>
                            <p
                              className="text-xs"
                              style={{ color: "#E9DDF8" }}
                            >
                              Click play to start the walkthrough
                            </p>
                          </div>

                          <div
                            className="absolute top-4 right-4 px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-2 pointer-events-none"
                            style={{
                              background: "rgba(40,12,65,.75)",
                              backdropFilter: "blur(6px)",
                              border: `1px solid rgba(255,255,255,.15)`,
                              color: "#FFFFFF",
                            }}
                          >
                            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                            HD
                          </div>
                        </>
                      ) : (
                        <iframe
                          src={VIDEO_URL}
                          title="Demo Video"
                          className="absolute inset-0 w-full h-full"
                          allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                          allowFullScreen
                          frameBorder="0"
                        ></iframe>
                      )}
                    </div>
                  </div>
                </div>

                {/* ===== FAQ Section ===== */}
                <div
                  className="rounded-2xl overflow-hidden"
                  style={{
                    background: C.card,
                    border: `1px solid ${C.border}`,
                    boxShadow: "0 4px 20px rgba(78,17,140,.08)",
                  }}
                >
                  <div
                    className="px-6 py-4"
                    style={{ background: C.goldGradient }}
                  >
                    <div className="flex items-center gap-2">
                      <HelpCircle size={20} style={{ color: "#FFFFFF" }} />
                      <h2
                        className="text-lg font-bold"
                        style={{ color: "#FFFFFF" }}
                      >
                        Frequently Asked Questions
                      </h2>
                    </div>
                    <p
                      className="text-sm"
                      style={{ color: "#FFFFFF", opacity: 0.75 }}
                    >
                      Find answers to common questions
                    </p>
                  </div>

                  <div className="p-4 md:p-6">
                    {/* Search */}
                    <div className="relative mb-4">
                      <Search
                        size={18}
                        className="absolute left-4 top-1/2 transform -translate-y-1/2"
                        style={{ color: C.muted }}
                      />
                      <input
                        type="text"
                        placeholder="Search FAQs..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-10 py-3 rounded-xl text-sm focus:outline-none transition"
                        style={{
                          background: C.input,
                          border: `1px solid ${C.border}`,
                          color: C.heading,
                        }}
                        onFocus={(e) => {
                          e.currentTarget.style.borderColor = C.gold;
                          e.currentTarget.style.boxShadow = `0 0 0 3px rgba(142,21,229,.15)`;
                        }}
                        onBlur={(e) => {
                          e.currentTarget.style.borderColor = C.border;
                          e.currentTarget.style.boxShadow = "none";
                        }}
                      />
                      {searchTerm && (
                        <button
                          onClick={() => setSearchTerm("")}
                          className="absolute right-4 top-1/2 transform -translate-y-1/2 transition"
                          style={{ color: C.muted }}
                        >
                          <X size={16} />
                        </button>
                      )}
                    </div>

                    <p className="text-xs mb-4" style={{ color: C.secondary }}>
                      Showing {filteredFaqs.length} of {faqs.length} FAQs
                    </p>

                    {Object.keys(groupedFaqs).length === 0 ? (
                      <div className="text-center py-12">
                        <div className="text-6xl mb-4">🔍</div>
                        <h3
                          className="text-lg font-semibold"
                          style={{ color: C.heading }}
                        >
                          No FAQs Found
                        </h3>
                        <p className="text-sm" style={{ color: C.secondary }}>
                          Try adjusting your search or filter
                        </p>
                        <button
                          onClick={() => {
                            setSearchTerm("");
                            setSelectedCategory("all");
                          }}
                          className="mt-4 text-sm font-medium transition"
                          style={{ color: C.gold }}
                        >
                          Clear filters
                        </button>
                      </div>
                    ) : (
                      Object.entries(groupedFaqs).map(
                        ([category, categoryFaqs]) => (
                          <div key={category} className="mb-6 last:mb-0">
                            <h3
                              id={`faq-${category.replace(/\s+/g, "-")}`}
                              className="text-sm font-semibold px-4 py-2 rounded-lg mb-3 flex items-center gap-2"
                              style={{
                                color: C.heading,
                                background: C.cardSecondary,
                                border: `1px solid ${C.border}`,
                              }}
                            >
                              <FolderOpen
                                size={16}
                                style={{ color: C.gold }}
                              />
                              {category} ({categoryFaqs.length})
                            </h3>

                            <div className="space-y-2">
                              {categoryFaqs.map((faq) => {
                                const isOpen = expandedFaq === faq.id;
                                return (
                                  <div
                                    key={faq.id}
                                    className="rounded-xl overflow-hidden transition-all duration-200"
                                    style={{
                                      background: isOpen
                                        ? "rgba(142,21,229,.08)"
                                        : "rgba(247,243,255,.65)",
                                      border: isOpen
                                        ? `1px solid ${C.gold}66`
                                        : `1px solid ${C.border}`,
                                      boxShadow: isOpen
                                        ? "0 8px 24px rgba(78,17,140,.08)"
                                        : "none",
                                    }}
                                  >
                                    <button
                                      onClick={() => toggleFaq(faq.id)}
                                      className="w-full px-4 py-3 text-left flex items-start gap-3 transition"
                                    >
                                      <span className="text-xl mt-0.5">
                                        {faq.icon}
                                      </span>
                                      <span
                                        className="text-sm font-medium pr-4 flex-1"
                                        style={{ color: C.heading }}
                                      >
                                        {faq.question}
                                      </span>
                                      <span
                                        className="transition-transform duration-300 flex-shrink-0 mt-1"
                                        style={{
                                          transform: isOpen
                                            ? "rotate(180deg)"
                                            : "rotate(0)",
                                          color: isOpen ? C.gold : C.muted,
                                        }}
                                      >
                                        <ChevronDown size={18} />
                                      </span>
                                    </button>

                                    {isOpen && (
                                      <div
                                        className="px-4 pb-3 pt-0"
                                        style={{
                                          borderTop: `1px solid ${C.border}`,
                                        }}
                                      >
                                        <p
                                          className="text-sm leading-relaxed pt-3"
                                          style={{ color: C.secondary }}
                                        >
                                          {faq.answer}
                                        </p>
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )
                      )
                    )}
                  </div>
                </div>
              </div>

              {/* ===== RIGHT COLUMN ===== */}
              <div className="lg:col-span-1 space-y-4 sticky top-4">
                {/* Categories */}
                <div
                  className="rounded-2xl overflow-hidden"
                  style={{
                    background: C.card,
                    border: `1px solid ${C.border}`,
                    boxShadow: "0 4px 20px rgba(78,17,140,.08)",
                  }}
                >
                  <div
                    className="px-4 py-3"
                    style={{ background: C.goldGradient }}
                  >
                    <h3
                      className="text-sm font-bold flex items-center gap-2"
                      style={{ color: "#FFFFFF" }}
                    >
                      <FolderOpen size={16} />
                      Categories
                    </h3>
                  </div>

                  <div className="p-4">
                    <button
                      onClick={() => setSelectedCategory("all")}
                      className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition mb-1"
                      style={
                        selectedCategory === "all"
                          ? {
                              background: "rgba(142,21,229,.15)",
                              color: C.heading,
                              border: `1px solid ${C.gold}66`,
                            }
                          : {
                              color: C.secondary,
                              border: "1px solid transparent",
                            }
                      }
                    >
                      <div className="flex items-center justify-between">
                        <span>📋 All Questions</span>
                        <span
                          className="text-xs px-2 py-0.5 rounded-full"
                          style={{
                            background: C.input,
                            border: `1px solid ${C.border}`,
                            color: C.secondary,
                          }}
                        >
                          {faqs.length}
                        </span>
                      </div>
                    </button>

                    {categories
                      .filter((c) => c !== "all")
                      .map((category) => (
                        <button
                          key={category}
                          onClick={() => {
                            setSelectedCategory(category);
                            setExpandedFaq(null);
                          }}
                          className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition mb-1"
                          style={
                            selectedCategory === category
                              ? {
                                  background: "rgba(142,21,229,.15)",
                                  color: C.heading,
                                  border: `1px solid ${C.gold}66`,
                                }
                              : {
                                  color: C.secondary,
                                  border: "1px solid transparent",
                                }
                          }
                        >
                          <div className="flex items-center justify-between">
                            <span>{category}</span>
                            <span
                              className="text-xs px-2 py-0.5 rounded-full"
                              style={{
                                background: C.input,
                                border: `1px solid ${C.border}`,
                                color: C.secondary,
                              }}
                            >
                              {categoryCounts[category] || 0}
                            </span>
                          </div>
                        </button>
                      ))}
                  </div>
                </div>

                {/* Need Help */}
                <div
                  className="rounded-2xl p-4"
                  style={{
                    background: "rgba(142,21,229,.08)",
                    border: `1px solid ${C.gold}55`,
                  }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Headphones size={18} style={{ color: C.gold }} />
                    <h3
                      className="text-sm font-bold"
                      style={{ color: C.heading }}
                    >
                      Need Help?
                    </h3>
                  </div>
                  <p className="text-xs mb-3" style={{ color: C.secondary }}>
                    Still have questions? Our support team is here to help.
                  </p>
                  <div className="space-y-2">
                    <a
                      href="/support"
                      className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition hover:-translate-y-[1px]"
                      style={{
                        background: C.goldGradient,
                        color: "#FFFFFF",
                        border: `1px solid ${C.goldHover}`,
                        boxShadow:
                          "inset 0 1px 1px rgba(255,255,255,.25), 0 6px 18px rgba(142,21,229,.35)",
                      }}
                    >
                      <MessageCircle size={16} />
                      Contact Support
                      <ArrowRight size={14} />
                    </a>
                    <a
                      href="/dashboard"
                      className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition"
                      style={{
                        background: C.input,
                        border: `1px solid ${C.border}`,
                        color: C.secondary,
                      }}
                    >
                      <Rocket size={16} />
                      Go to Dashboard
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 p-3 rounded-full transition z-50"
          style={{
            background: C.goldGradient,
            color: "#FFFFFF",
            border: `1px solid ${C.goldHover}`,
            boxShadow: "0 8px 24px rgba(142,21,229,.45)",
          }}
        >
          <ChevronUp size={20} />
        </button>
      )}

      <style>{`
        .custom-scroll::-webkit-scrollbar { width: 6px; }
        .custom-scroll::-webkit-scrollbar-track { background: transparent; }
        .custom-scroll::-webkit-scrollbar-thumb {
          background: rgba(142,21,229,.4);
          border-radius: 20px;
        }
        .custom-scroll::-webkit-scrollbar-thumb:hover {
          background: rgba(142,21,229,.7);
        }
        .custom-scroll { scroll-behavior: smooth; }
        @keyframes ping {
          0% { transform: scale(0.8); opacity: 0.8; }
          100% { transform: scale(1.5); opacity: 0; }
        }
        .animate-ping {
          animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
      `}</style>
    </div>
  );
};

export default Training;
