import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
  Search,
  ExternalLink,
  CheckCircle2,
  Circle,
  Copy,
  ShoppingBag,
  Lightbulb,
  Store,
  FileText,
  Image as ImageIcon,
  Download,
  ArrowRight,
  Sparkles,
} from "lucide-react";

// ============================================================
// SELLING PLATFORMS
// ============================================================

const PLATFORMS = [
  {
    id: "etsy",
    name: "Etsy",
    tagline: "Popular for party printables",
    description:
      "List party invitations, bingo games, decorations, and printable bundles.",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900&auto=format&fit=crop&q=85",
    logo: "E",
    color: "#F1641E",
    website: "https://www.etsy.com/sell",

    steps: [
      {
        title: "Create Your Etsy Seller Account",
        description:
          "Open Etsy, set up your shop, and complete the required seller information.",
      },
      {
        title: "Prepare Your Party Product",
        description:
          "Download your completed printable files from AI Party Product Factory.",
      },
      {
        title: "Create Product Preview Images",
        description:
          "Prepare attractive cover images and mockups showing what buyers receive.",
      },
      {
        title: "Add a Digital Product Listing",
        description:
          "Create a new listing and choose the appropriate digital product option.",
      },
      {
        title: "Add Title, Description & Tags",
        description:
          "Use your AI Sales Kit to prepare a clear title, product description, and relevant keywords.",
      },
      {
        title: "Upload Files and Set Price",
        description:
          "Upload your downloadable files, set pricing, and review the listing.",
      },
      {
        title: "Publish Your Listing",
        description:
          "Check the final preview, marketplace fees, and current policies before publishing.",
      },
    ],

    tip:
      "For party printables, show exactly what is included. Mention file dimensions, formats, and whether the product is editable.",
  },

  {
    id: "gumroad",
    name: "Gumroad",
    tagline: "Simple digital product selling",
    description:
      "Sell downloadable party kits, printable collections, and digital bundles.",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=900&auto=format&fit=crop&q=85",
    logo: "G",
    color: "#F59A70",
    website: "https://gumroad.com/",

    steps: [
      {
        title: "Create a Gumroad Account",
        description:
          "Register as a creator and complete your profile and payment settings.",
      },
      {
        title: "Create a New Digital Product",
        description:
          "Add your product using Gumroad's digital product creation tools.",
      },
      {
        title: "Upload Party Product Files",
        description:
          "Upload your PDF, PNG, or ZIP download package.",
      },
      {
        title: "Add Cover Image & Product Details",
        description:
          "Upload a product cover and explain what customers will receive.",
      },
      {
        title: "Set Your Selling Price",
        description:
          "Choose your price and review available checkout settings.",
      },
      {
        title: "Publish & Share",
        description:
          "Publish your product and share its link with interested customers.",
      },
    ],

    tip:
      "A simple product cover and a clear What's Included section can help shoppers understand your digital download.",
  },

  {
    id: "payhip",
    name: "Payhip",
    tagline: "Digital download storefront",
    description:
      "Create a storefront for party printables, invitations, and seasonal bundles.",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=900&auto=format&fit=crop&q=85",
    logo: "P",
    color: "#6960D9",
    website: "https://payhip.com/",

    steps: [
      {
        title: "Create a Payhip Store",
        description:
          "Sign up, configure your store profile, and complete payout settings.",
      },
      {
        title: "Add a Digital Product",
        description:
          "Choose the digital product option to begin your listing.",
      },
      {
        title: "Upload Your Download Files",
        description:
          "Upload the completed party product or bundle.",
      },
      {
        title: "Add Images & Description",
        description:
          "Create an attractive listing with a clear product description and preview images.",
      },
      {
        title: "Set Price & Publish",
        description:
          "Set your product price and review the available publishing options.",
      },
      {
        title: "Check the Download Experience",
        description:
          "Test that your product is displayed correctly and buyers receive the intended files.",
      },
    ],

    tip:
      "Include a short instruction PDF with your downloads explaining printing, cutting, and using the party products.",
  },

  {
    id: "shopify",
    name: "Shopify",
    tagline: "Build your own branded store",
    description:
      "Sell your party product collections through your own online storefront.",
    image:
      "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=900&auto=format&fit=crop&q=85",
    logo: "S",
    color: "#77A942",
    website: "https://www.shopify.com/",

    steps: [
      {
        title: "Create Your Shopify Store",
        description:
          "Choose your store name, theme, and complete the required setup.",
      },
      {
        title: "Configure Digital Downloads",
        description:
          "Set up an appropriate digital product delivery solution.",
      },
      {
        title: "Add a New Product",
        description:
          "Create a product entry for your party printable or bundle.",
      },
      {
        title: "Add Product Images",
        description:
          "Upload product previews and explain what your download contains.",
      },
      {
        title: "Set Pricing & Delivery",
        description:
          "Configure your price and digital fulfillment settings.",
      },
      {
        title: "Test & Publish",
        description:
          "Check your product page, checkout, and download delivery before launch.",
      },
    ],

    tip:
      "Your own store offers more control over branding, but you will need a strategy for attracting visitors.",
  },
];

// ============================================================
// PLATFORM CARD
// ============================================================

function PlatformCard({
  platform,
  selected,
  onClick,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        group overflow-hidden rounded-[18px] border-2 bg-white
        text-left transition-all duration-300
        hover:-translate-y-1 hover:shadow-xl
        ${
          selected
            ? "border-purple-500 shadow-[0_12px_35px_rgba(126,58,242,0.12)]"
            : "border-[#eee8f5] shadow-sm"
        }
      `}
    >
      <div className="relative h-[150px] overflow-hidden bg-purple-50">
        <img
          src={platform.image}
          alt={`${platform.name} digital selling guide`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        <div
          className="absolute bottom-3 left-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[25px] font-extrabold shadow-md"
          style={{
            color: platform.color,
          }}
        >
          {platform.logo}
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-[17px] font-extrabold text-[#30233f]">
          {platform.name}
        </h3>

        <p className="mt-1 text-[12px] font-semibold text-purple-600">
          {platform.tagline}
        </p>

        <p className="mt-3 min-h-[55px] text-[13px] leading-6 text-[#8b8197]">
          {platform.description}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <span
            className={`
              rounded-full px-3 py-1.5 text-[11px] font-bold
              ${
                selected
                  ? "bg-purple-600 text-white"
                  : "bg-purple-50 text-purple-700"
              }
            `}
          >
            {selected ? "Selected" : "View Guide"}
          </span>

          <ArrowRight
            size={17}
            className="text-purple-500"
          />
        </div>
      </div>
    </button>
  );
}

// ============================================================
// MAIN PAGE
// ============================================================

export default function WhereToSell() {
  const [selectedId, setSelectedId] =
    useState("etsy");

  const [search, setSearch] = useState("");

  const [completedSteps, setCompletedSteps] =
    useState({});

  const [copied, setCopied] = useState(false);

  const selectedPlatform =
    PLATFORMS.find(
      (platform) => platform.id === selectedId
    ) || PLATFORMS[0];

  const filteredPlatforms = PLATFORMS.filter(
    (platform) =>
      `${platform.name} ${platform.description}`
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  const completed =
    completedSteps[selectedId] || [];

  const toggleStep = (index) => {
    setCompletedSteps((previous) => {
      const current = previous[selectedId] || [];

      const updated = current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index];

      return {
        ...previous,
        [selectedId]: updated,
      };
    });
  };

  const selectPlatform = (id) => {
    setSelectedId(id);
    setCopied(false);
  };

  const copyChecklist = async () => {
    const text = selectedPlatform.steps
      .map(
        (step, index) =>
          `${index + 1}. ${step.title}\n${step.description}`
      )
      .join("\n\n");

    try {
      await navigator.clipboard.writeText(
        `${selectedPlatform.name} Listing Guide\n\n${text}`
      );

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#faf9ff]">
      {/* EXISTING SIDEBAR */}
      <Sidebar />

      <div className="ml-0 flex min-h-screen flex-1 flex-col md:ml-[18rem]">
        {/* EXISTING NAVBAR */}
        <Navbar />

        <main className="flex-1 px-5 pb-12 pt-6 lg:px-8">
          {/* ========================================= */}
          {/* HERO SECTION */}
          {/* ========================================= */}

          <section className="relative overflow-hidden rounded-[24px] border border-[#e9d7f9] bg-gradient-to-r from-[#eee2ff] via-[#fae8f8] to-[#fff0e1] px-8 py-10 lg:px-11">
            <div className="relative z-10 max-w-[670px]">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[11px] font-extrabold uppercase tracking-wider text-purple-700 shadow-sm">
                <Sparkles size={15} />

                Digital Seller Playbook
              </span>

              <h1 className="mt-5 text-[30px] font-extrabold leading-tight tracking-tight text-[#481477] lg:text-[39px]">
                Your Party Products Deserve
                <br />
                the Perfect Marketplace.
              </h1>

              <p className="mt-4 max-w-[570px] text-[14px] leading-7 text-[#796988]">
                Discover where to sell your digital
                party products and follow simple,
                step-by-step instructions to create
                professional product listings.
              </p>
            </div>

            <img
              src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=700&auto=format&fit=crop&q=85"
              alt="Party celebration"
              className="absolute -bottom-10 right-[-20px] hidden h-[250px] w-[300px] rotate-[-8deg] rounded-[24px] border-[9px] border-white object-cover shadow-xl xl:block"
            />
          </section>

          {/* ========================================= */}
          {/* PLATFORM SELECTION */}
          {/* ========================================= */}

          <section className="mt-9">
            <div className="mb-5 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <h2 className="text-[22px] font-extrabold text-[#30233f]">
                  Choose Your Selling Platform
                </h2>

                <p className="mt-2 text-[13px] text-[#93889e]">
                  Select a marketplace to see its
                  complete digital product listing guide.
                </p>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-[#ece5f3] bg-white px-4 py-3">
                <Search
                  size={17}
                  className="text-[#9b8cae]"
                />

                <input
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                  placeholder="Search platforms..."
                  className="w-full bg-transparent text-[13px] outline-none md:w-[210px]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {filteredPlatforms.map((platform) => (
                <PlatformCard
                  key={platform.id}
                  platform={platform}
                  selected={
                    selectedId === platform.id
                  }
                  onClick={() =>
                    selectPlatform(platform.id)
                  }
                />
              ))}
            </div>
          </section>

          {/* ========================================= */}
          {/* LISTING GUIDE */}
          {/* ========================================= */}

          <section className="mt-8 overflow-hidden rounded-[22px] border border-[#eee6f5] bg-white shadow-sm">
            {/* HEADER */}

            <div className="flex flex-col justify-between gap-5 border-b border-[#f0eaf5] p-7 lg:flex-row lg:items-center">
              <div className="flex items-center gap-4">
                <div
                  className="flex h-[56px] w-[56px] items-center justify-center rounded-2xl bg-purple-50 text-[27px] font-extrabold"
                  style={{
                    color:
                      selectedPlatform.color,
                  }}
                >
                  {selectedPlatform.logo}
                </div>

                <div>
                  <h2 className="text-[21px] font-extrabold text-[#30233f]">
                    How to List on{" "}
                    {selectedPlatform.name}
                  </h2>

                  <p className="mt-1 text-[13px] text-[#968b9e]">
                    Follow these steps to publish
                    your digital party product.
                  </p>
                </div>
              </div>

              <a
                href={selectedPlatform.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-purple-200 px-5 py-3 text-[12px] font-bold text-purple-700 transition hover:bg-purple-50"
              >
                Visit {selectedPlatform.name}

                <ExternalLink size={15} />
              </a>
            </div>

            {/* CONTENT */}

            <div className="grid grid-cols-1 gap-8 p-6 lg:grid-cols-[1.5fr_1fr] lg:p-8">
              {/* LEFT - STEPS */}

              <div>
                <h3 className="mb-5 text-[12px] font-extrabold uppercase tracking-widest text-purple-600">
                  Step-by-Step Listing Guide
                </h3>

                <div className="space-y-3">
                  {selectedPlatform.steps.map(
                    (step, index) => {
                      const isComplete =
                        completed.includes(index);

                      return (
                        <button
                          type="button"
                          key={index}
                          onClick={() =>
                            toggleStep(index)
                          }
                          className={`
                            flex w-full items-start gap-4 rounded-xl border p-4 text-left transition
                            ${
                              isComplete
                                ? "border-purple-200 bg-purple-50"
                                : "border-[#f0eaf5] bg-white hover:border-purple-200"
                            }
                          `}
                        >
                          {isComplete ? (
                            <CheckCircle2
                              size={21}
                              className="mt-0.5 shrink-0 text-purple-600"
                            />
                          ) : (
                            <Circle
                              size={21}
                              className="mt-0.5 shrink-0 text-[#d5c5e5]"
                            />
                          )}

                          <div>
                            <h4
                              className={`
                                text-[14px] font-extrabold
                                ${
                                  isComplete
                                    ? "text-purple-700"
                                    : "text-[#382b46]"
                                }
                              `}
                            >
                              {step.title}
                            </h4>

                            <p className="mt-2 text-[13px] leading-6 text-[#8d8298]">
                              {step.description}
                            </p>
                          </div>
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              {/* RIGHT - TIPS */}

              <div className="h-fit rounded-[17px] border border-[#eadcf9] bg-[#f8f5ff] p-6">
                <div className="flex items-center gap-2 text-purple-700">
                  <Lightbulb size={20} />

                  <h3 className="text-[16px] font-extrabold">
                    Seller's Quick Tip
                  </h3>
                </div>

                <p className="mt-4 text-[13px] leading-7 text-[#82738e]">
                  {selectedPlatform.tip}
                </p>

                <div className="mt-6 overflow-hidden rounded-xl border border-[#e8def0] bg-white p-3">
                  <img
                    src={selectedPlatform.image}
                    alt={`${selectedPlatform.name} listing example`}
                    className="h-[170px] w-full rounded-lg object-cover"
                  />

                  <h4 className="mt-3 text-[13px] font-extrabold text-[#382b46]">
                    Digital Party Printable
                  </h4>

                  <p className="mt-1 text-[12px] text-[#93889e]">
                    Example product presentation
                  </p>
                </div>

                <div className="mt-5 rounded-xl border border-[#f1dfb7] bg-[#fff9ec] p-4">
                  <p className="text-[12px] leading-6 text-[#937344]">
                    <strong>
                      Before publishing:
                    </strong>{" "}
                    Check spelling, file formats,
                    image quality, and your commercial
                    usage rights.
                  </p>
                </div>
              </div>
            </div>

            {/* FOOTER */}

            <div className="flex flex-col justify-between gap-4 border-t border-[#f1ebf5] bg-[#fdfcff] px-7 py-5 sm:flex-row sm:items-center">
              <p className="text-[13px] font-bold text-[#93889e]">
                <span className="text-purple-700">
                  {completed.length}
                </span>{" "}
                of {selectedPlatform.steps.length}{" "}
                steps completed
              </p>

              <button
                type="button"
                onClick={copyChecklist}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 text-[12px] font-bold text-white shadow-md transition hover:opacity-90"
              >
                <Copy size={15} />

                {copied
                  ? "Checklist Copied!"
                  : "Copy Listing Checklist"}
              </button>
            </div>
          </section>

          {/* ========================================= */}
          {/* BOTTOM NOTICE */}
          {/* ========================================= */}

          <section className="mt-7 flex items-start gap-4 rounded-[17px] border border-[#f1e3bb] bg-[#fff9ec] p-6">
            <Lightbulb
              size={26}
              className="shrink-0 text-[#b88728]"
            />

            <div>
              <h3 className="text-[14px] font-extrabold text-[#7b571c]">
                A Smart Seller Starts With a
                Complete Product Package
              </h3>

              <p className="mt-2 text-[13px] leading-6 text-[#937d5a]">
                Include clear preview images,
                printable dimensions, downloadable
                files, and simple instructions.
                Verify each marketplace's current
                rules and fees before listing.
              </p>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}