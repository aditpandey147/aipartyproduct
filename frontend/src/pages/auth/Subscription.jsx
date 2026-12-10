// frontend/src/pages/settings/Subscription.jsx

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import api from "../../services/api";
import toast from "react-hot-toast";

import {
  Crown,
  CheckCircle,
  Calendar,
  Package,
  Sparkles,
  Zap,
  TrendingUp,
  Headphones,
  ArrowRight,
  Clock,
  XCircle,
  RefreshCw,
  Tag,
  Hash,
  CalendarDays,
  Info,
  Layers,
  BadgeCheck,
  Gift,
  Infinity as InfinityIcon,
  Palette,
  Boxes,
  Building2,
  PartyPopper,
  ShoppingBag,
  Megaphone,
  Store,
} from "lucide-react";

// ================================================================
// THEME — AI PARTY PRODUCT FACTORY
// ================================================================

const THEME = {
  bg: "#faf9ff",
  panel: "#ffffff",
  panelDark: "#f7f2ff",

  border: "#ede8fb",
  borderStrong: "rgba(118,32,232,.35)",

  text: "#151032",
  textMuted: "#62558f",
  textDim: "#8b7fb3",

  primary: "#7620e8",
  primaryBright: "#d634ef",
  primarySoft: "#8c1aff",
  primaryDeep: "#4d00af",

  primaryDim: "rgba(118,32,232,.10)",
  primaryBorder: "rgba(118,32,232,.35)",

  gradient:
    "linear-gradient(110deg, #d634ef 0%, #8e15e5 50%, #4d00af 100%)",
};

// ================================================================
// EXTERNAL URL HELPER
// ================================================================

const UPGRADES_URL = "https://www.aipartyproduct.live/upgrades";

const openUpgrades = () => {
  window.open(UPGRADES_URL, "_blank", "noopener,noreferrer");
};

// ================================================================
// PLAN META
// Match these IDs with your MongoDB plans collection.
// ================================================================

const PLAN_META = {
  1: {
    Icon: Gift,
    color: "#8b7fb3",
    label: "Free",
  },

  2: {
    Icon: PartyPopper,
    color: "#7620e8",
    label: "AI Party Product Factory",
  },

  3: {
    Icon: Zap,
    color: "#8e15e5",
    label: "FE + TURBO",
  },

  4: {
    Icon: InfinityIcon,
    color: "#64748b",
    label: "Party Creator Unlimited Silver",
  },

  5: {
    Icon: Crown,
    color: "#d97706",
    label: "Party Creator Unlimited Gold",
  },

  6: {
    Icon: Palette,
    color: "#a855f7",
    label: "Premium Party Design Studio",
  },

  7: {
    Icon: Store,
    color: "#0ea5a4",
    label: "AI Party Business Studio Silver",
  },

  8: {
    Icon: Crown,
    color: "#d97706",
    label: "AI Party Business Studio Gold",
  },

  9: {
    Icon: Boxes,
    color: "#ec4899",
    label: "AI Party Bundle Empire",
  },

  10: {
    Icon: Sparkles,
    color: "#8e15e5",
    label: "Party Creator Lite Max",
  },

  11: {
    Icon: Megaphone,
    color: "#0ea5a4",
    label: "AI Party Traffic Max",
  },

  12: {
    Icon: Package,
    color: "#64748b",
    label: "DFY Party Product Silver",
  },

  13: {
    Icon: Gift,
    color: "#d97706",
    label: "DFY Party Product Gold",
  },

  14: {
    Icon: Building2,
    color: "#7620e8",
    label: "Agency License",
  },

  15: {
    Icon: ShoppingBag,
    color: "#ec4899",
    label: "Reseller License",
  },
};

// ================================================================
// NORMALIZE PLAN ID
// ================================================================

const normalizePlanId = (planId) => {
  if (Array.isArray(planId)) {
    const ids = planId
      .map(Number)
      .filter((id) => Number.isFinite(id) && id > 0);

    return ids.length ? Math.max(...ids) : 1;
  }

  return Number(planId) || 1;
};

// ================================================================
// PLAN META HELPER
// ================================================================

const getPlanMeta = (planId, planName = "") => {
  const id = normalizePlanId(planId);

  const name = String(planName).toLowerCase();

  // Prefer the actual backend plan name when available.
  const matchedPlan = Object.values(PLAN_META).find(
    (item) => item.label.toLowerCase() === name
  );

  return (
    matchedPlan ||
    PLAN_META[id] || {
      Icon: Package,
      color: "#8b7fb3",
      label: "Party Product Plan",
    }
  );
};

// ================================================================
// PLAN ICON
// ================================================================

const PlanIcon = ({
  planId,
  planName,
  size = 14,
  strokeWidth = 2,
}) => {
  const { Icon, color } = getPlanMeta(planId, planName);

  return (
    <Icon
      size={size}
      strokeWidth={strokeWidth}
      color={color}
    />
  );
};

// ================================================================
// GET PLAN COLORS
// ================================================================

const getPlanColor = (planId, planName) => {
  const { color } = getPlanMeta(planId, planName);

  return {
    bg: `${color}18`,
    border: `${color}55`,
    fg: color,
  };
};

// ================================================================
// STATUS CONFIGURATION
// ================================================================

const STATUS_META = {
  active: {
    Icon: CheckCircle,
    bg: "rgba(14,165,164,.12)",
    border: "rgba(14,165,164,.35)",
    fg: "#0d9488",
    label: "Active",
    message:
      "This plan is currently active and providing access to your AI Party Product Factory account.",
  },

  cancelled: {
    Icon: XCircle,
    bg: "rgba(220,38,38,.12)",
    border: "rgba(220,38,38,.35)",
    fg: "#dc2626",
    label: "Cancelled",
    message:
      "This plan has been cancelled and is no longer active.",
  },

  refunded: {
    Icon: RefreshCw,
    bg: "rgba(214,52,239,.12)",
    border: "rgba(214,52,239,.35)",
    fg: "#c026d3",
    label: "Refunded",
    message:
      "This plan has been refunded and its associated access may no longer be available.",
  },

  pending: {
    Icon: Clock,
    bg: "rgba(118,32,232,.12)",
    border: "rgba(118,32,232,.35)",
    fg: "#7620e8",
    label: "Pending",
    message:
      "Your plan is pending activation. Please contact support if the status does not update.",
  },

  expired: {
    Icon: Clock,
    bg: "rgba(245,158,11,.12)",
    border: "rgba(245,158,11,.35)",
    fg: "#d97706",
    label: "Expired",
    message:
      "This plan has expired. Visit the upgrades page to explore available plans.",
  },

  inactive: {
    Icon: Info,
    bg: "rgba(100,116,139,.12)",
    border: "rgba(100,116,139,.35)",
    fg: "#64748b",
    label: "Inactive",
    message:
      "This plan is not currently active on your account.",
  },

  unknown: {
    Icon: Info,
    bg: "rgba(100,116,139,.12)",
    border: "rgba(100,116,139,.35)",
    fg: "#64748b",
    label: "Unknown",
    message:
      "The current status of this plan is unavailable.",
  },
};

const normalizeStatus = (status) => {
  const value = String(status || "")
    .trim()
    .toLowerCase();

  if (value === "canceled") return "cancelled";

  return value || "unknown";
};

const getStatusMeta = (status) => {
  return (
    STATUS_META[normalizeStatus(status)] ||
    STATUS_META.unknown
  );
};

// ================================================================
// DATE HELPER
// ================================================================

const formatDate = (date) => {
  if (!date) return "N/A";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return "N/A";
  }

  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

// ================================================================
// GET PLAN DISPLAY NAME
// ================================================================

const getPlanDisplayName = (plan) => {
  if (!plan) return "Free Plan";

  return (
    plan.name ||
    plan.planName ||
    getPlanMeta(plan.planId).label
  );
};

// ================================================================
// GET VALIDITY
// ================================================================

const getValidity = (plan) => {
  const days =
    plan?.validityDays ??
    plan?.validity_days ??
    null;

  if (
    plan?.isLifetime === true ||
    plan?.lifetime === true ||
    String(plan?.validity || "").toLowerCase() === "lifetime"
  ) {
    return "Lifetime Access";
  }

  if (days !== null && Number(days) > 0) {
    return `${days} days`;
  }

  return "Validity not specified";
};

// ================================================================
// GET EXPIRY DATE
// ================================================================

const getExpiryDate = (plan) => {
  if (
    plan?.isLifetime === true ||
    plan?.lifetime === true ||
    String(plan?.validity || "").toLowerCase() === "lifetime"
  ) {
    return "Lifetime Access";
  }

  const expiry =
    plan?.expiryDate ||
    plan?.expiresAt ||
    plan?.endDate;

  if (expiry) {
    return formatDate(expiry);
  }

  const startDate =
    plan?.purchaseDate ||
    plan?.createdAt ||
    plan?.startDate;

  const days = Number(
    plan?.validityDays ??
    plan?.validity_days
  );

  if (startDate && Number.isFinite(days) && days > 0) {
    const start = new Date(startDate);

    if (!Number.isNaN(start.getTime())) {
      return formatDate(
        new Date(
          start.getTime() +
            days * 24 * 60 * 60 * 1000
        )
      );
    }
  }

  return "N/A";
};

// ================================================================
// STATUS BADGE
// ================================================================

const StatusBadge = ({ status }) => {
  const meta = getStatusMeta(status);
  const Icon = meta.Icon;

  return (
    <span
      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap"
      style={{
        background: meta.bg,
        border: `1px solid ${meta.border}`,
        color: meta.fg,
      }}
    >
      <Icon size={12} />
      {meta.label}
    </span>
  );
};

// ================================================================
// STAT CARD
// ================================================================

const StatCard = ({
  Icon,
  label,
  value,
  color,
  highlight = false,
}) => {
  return (
    <div
      className="relative overflow-hidden rounded-xl p-4 shadow-sm transition-all hover:-translate-y-0.5"
      style={{
        background: THEME.panel,
        border: `1px solid ${
          highlight ? `${color}45` : THEME.border
        }`,
      }}
    >
      {highlight && (
        <div
          className="absolute -right-4 -top-4 w-16 h-16 rounded-full blur-xl"
          style={{ background: `${color}20` }}
        />
      )}

      <div className="relative flex items-center justify-between mb-2">
        <span
          className="w-9 h-9 rounded-lg flex items-center justify-center"
          style={{
            background: `${color}15`,
            border: `1px solid ${color}35`,
          }}
        >
          <Icon size={16} color={color} />
        </span>
      </div>

      <p
        className="relative text-2xl font-bold tabular-nums"
        style={{ color }}
      >
        {value}
      </p>

      <p
        className="relative text-xs font-medium mt-1"
        style={{ color: THEME.textMuted }}
      >
        {label}
      </p>
    </div>
  );
};

// ================================================================
// PLAN DETAIL ITEM
// ================================================================

const DetailItem = ({
  Icon,
  label,
  value,
  color,
  mono = false,
}) => {
  return (
    <div
      className="flex items-center gap-2.5 p-3 rounded-lg min-w-0"
      style={{
        background: "rgba(247,242,255,.7)",
        border: `1px solid ${THEME.border}`,
      }}
    >
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{
          background: `${color}15`,
          border: `1px solid ${color}35`,
        }}
      >
        <Icon size={15} color={color} />
      </div>

      <div className="min-w-0">
        <p
          className="text-[10px] font-medium uppercase tracking-wider mb-0.5"
          style={{ color: THEME.textDim }}
        >
          {label}
        </p>

        <p
          className={`text-xs font-medium break-words ${
            mono ? "font-mono" : ""
          }`}
          style={{ color: THEME.text }}
        >
          {value || "N/A"}
        </p>
      </div>
    </div>
  );
};

// ================================================================
// CHECK CURRENT PLAN
// ================================================================

const isCurrentPlan = (plan, currentPlan) => {
  if (!currentPlan) return false;

  if (
    normalizeStatus(plan.status) !== "active"
  ) {
    return false;
  }

  if (plan._id && currentPlan._id) {
    return String(plan._id) === String(currentPlan._id);
  }

  if (
    plan.transactionId &&
    currentPlan.transactionId
  ) {
    return (
      plan.transactionId === currentPlan.transactionId
    );
  }

  return (
    normalizePlanId(plan.planId) ===
    normalizePlanId(currentPlan.planId)
  );
};

// ================================================================
// MAIN SUBSCRIPTION PAGE
// ================================================================

const Subscription = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [subscription, setSubscription] = useState(null);
  const [error, setError] = useState(false);

  // ==============================================================
  // FETCH SUBSCRIPTION
  // ==============================================================

  const fetchSubscription = async () => {
    try {
      setLoading(true);
      setError(false);

      const response = await api.get(
        "/subscription/my-subscription"
      );

      if (response.data?.success) {
        setSubscription(response.data.data || null);
      } else {
        setSubscription(null);
        setError(true);
      }
    } catch (error) {
      console.error(
        "Error fetching subscription:",
        error
      );

      setError(true);

      toast.error(
        "Failed to load subscription details"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubscription();
  }, []);

  // ==============================================================
  // SUBSCRIPTION DATA
  // ==============================================================

  const currentPlan =
    subscription?.currentPlan || null;

  const allPlans = Array.isArray(
    subscription?.allPlans
  )
    ? subscription.allPlans
    : [];

  const isActive =
    subscription?.isActive ??
    (normalizeStatus(currentPlan?.status) === "active");

  const totalSubscriptions = allPlans.length;

  const activeSubscriptions = allPlans.filter(
    (plan) =>
      normalizeStatus(plan.status) === "active"
  ).length;

  const cancelledSubscriptions = allPlans.filter(
    (plan) =>
      normalizeStatus(plan.status) === "cancelled"
  ).length;

  const refundedSubscriptions = allPlans.filter(
    (plan) =>
      normalizeStatus(plan.status) === "refunded"
  ).length;

  // ==============================================================
  // MAIN UI
  // ==============================================================

  return (
    <div
      className="flex h-screen"
      style={{
        background: THEME.bg,
        fontFamily: "'Inter', Arial, sans-serif",
      }}
    >
      <Sidebar />

      <div className="flex-1 ml-0 md:ml-[18rem] flex flex-col min-h-0 min-w-0">
        <Navbar />

        <main className="flex-1 overflow-y-auto p-4 md:p-6">

          {/* ====================================================
              LOADING STATE
          ==================================================== */}

          {loading ? (
            <div className="min-h-[70vh] flex items-center justify-center">
              <div className="text-center">

                <div className="relative w-16 h-16 mx-auto mb-4">
                  <div
                    className="absolute inset-0 border-4 rounded-full"
                    style={{
                      borderColor:
                        "rgba(118,32,232,.2)",
                    }}
                  />

                  <div
                    className="absolute inset-0 border-4 rounded-full animate-spin"
                    style={{
                      borderColor: THEME.primary,
                      borderTopColor: "transparent",
                    }}
                  />
                </div>

                <p
                  className="text-sm font-medium"
                  style={{ color: THEME.textMuted }}
                >
                  Loading your subscriptions...
                </p>
              </div>
            </div>

          /* ====================================================
              ERROR STATE
          ==================================================== */

          ) : error ? (
            <div className="min-h-[70vh] flex items-center justify-center">
              <div className="text-center max-w-md">

                <div
                  className="inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-6"
                  style={{
                    background: "#fff1f2",
                    border: "1px solid #fecdd3",
                  }}
                >
                  <Info
                    size={36}
                    color="#dc2626"
                  />
                </div>

                <h2
                  className="text-2xl font-bold mb-3"
                  style={{ color: THEME.text }}
                >
                  Unable to Load Subscriptions
                </h2>

                <p
                  className="text-sm mb-6 leading-relaxed"
                  style={{ color: THEME.textMuted }}
                >
                  We couldn't retrieve your subscription
                  information. Please try again.
                </p>

                <button
                  onClick={fetchSubscription}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white transition hover:brightness-110"
                  style={{
                    background: THEME.gradient,
                  }}
                >
                  <RefreshCw size={16} />
                  Try Again
                </button>

              </div>
            </div>

          /* ====================================================
              EMPTY STATE
          ==================================================== */

          ) : !subscription ? (
            <div className="min-h-[70vh] flex items-center justify-center">
              <div className="text-center max-w-md">

                <div
                  className="inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-6"
                  style={{
                    background: THEME.panelDark,
                    border: `1px solid ${THEME.border}`,
                  }}
                >
                  <PartyPopper
                    size={36}
                    color={THEME.primary}
                    strokeWidth={1.5}
                  />
                </div>

                <h2
                  className="text-2xl font-bold mb-3"
                  style={{ color: THEME.text }}
                >
                  No Subscriptions Found
                </h2>

                <p
                  className="text-sm mb-6 leading-relaxed"
                  style={{ color: THEME.textMuted }}
                >
                  Unlock powerful AI party product creation
                  tools and start building your digital
                  product collection.
                </p>

                <button
                  onClick={openUpgrades}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white transition-all hover:-translate-y-0.5 hover:brightness-110"
                  style={{
                    background: THEME.gradient,
                    border: "1px solid #8c1aff",
                    boxShadow:
                      "0 8px 24px rgba(118,32,232,.25)",
                  }}
                >
                  <Sparkles size={16} />
                  Explore Plans
                  <ArrowRight size={16} />
                </button>

              </div>
            </div>

          /* ====================================================
              SUBSCRIPTION CONTENT
          ==================================================== */

          ) : (
            <div className="max-w-7xl mx-auto">

              {/* ================= HEADER ================= */}

              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>

                  <h1
                    className="text-2xl font-bold tracking-tight"
                    style={{ color: THEME.text }}
                  >
                    My Subscriptions
                  </h1>

                  <p
                    className="text-sm mt-1"
                    style={{ color: THEME.textMuted }}
                  >
                    Manage your AI Party Product Factory plans,
                    upgrades, and account access.
                  </p>

                </div>

                <div className="flex items-center gap-2">

                  <button
                    onClick={fetchSubscription}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-xl transition hover:bg-purple-50"
                    style={{
                      background: THEME.panel,
                      border: `1px solid ${THEME.border}`,
                      color: THEME.primary,
                    }}
                    title="Refresh subscriptions"
                    aria-label="Refresh subscriptions"
                  >
                    <RefreshCw size={16} />
                  </button>

                  <button
                    onClick={openUpgrades}
                    className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-xl transition-all hover:border-purple-400"
                    style={{
                      background: THEME.panel,
                      border: `1px solid ${THEME.border}`,
                      color: THEME.text,
                    }}
                  >
                    <Layers
                      size={15}
                      color={THEME.primary}
                    />

                    Compare Plans
                  </button>

                </div>
              </div>

              {/* ================= CURRENT PLAN ================= */}

              {currentPlan && (
                <div
                  className="relative overflow-hidden rounded-2xl p-6 md:p-8 mb-6"
                  style={{
                    background:
                      "radial-gradient(circle at 90% 10%, rgba(118,32,232,.15), transparent 55%), linear-gradient(105deg, #fbfaff 0%, #f2edff 100%)",

                    border: `1px solid ${THEME.primaryBorder}`,

                    boxShadow:
                      "0 20px 50px -15px rgba(80,40,160,.18), 0 0 0 1px rgba(255,255,255,.5) inset",
                  }}
                >

                  <div
                    className="absolute top-0 right-0 w-72 h-72 rounded-full blur-3xl -mr-24 -mt-24 pointer-events-none"
                    style={{
                      background: "rgba(118,32,232,.12)",
                    }}
                  />

                  <div
                    className="absolute inset-0 opacity-[.04] pointer-events-none"
                    style={{
                      backgroundImage:
                        "linear-gradient(#7620e8 1px, transparent 1px), linear-gradient(90deg, #7620e8 1px, transparent 1px)",

                      backgroundSize: "32px 32px",
                    }}
                  />

                  <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">

                    <div className="flex items-center gap-4">

                      <div
                        className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
                        style={{
                          background: getPlanColor(
                            currentPlan.planId,
                            getPlanDisplayName(currentPlan)
                          ).bg,

                          border: `1px solid ${
                            getPlanColor(
                              currentPlan.planId,
                              getPlanDisplayName(currentPlan)
                            ).border
                          }`,
                        }}
                      >
                        <PlanIcon
                          planId={currentPlan.planId}
                          planName={getPlanDisplayName(currentPlan)}
                          size={30}
                        />
                      </div>

                      <div>

                        <div
                          className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider mb-1.5"
                          style={{
                            color: THEME.primarySoft,
                          }}
                        >
                          <BadgeCheck size={13} />
                          Your Current Plan
                        </div>

                        <h2
                          className="text-xl md:text-2xl font-bold"
                          style={{ color: THEME.text }}
                        >
                          {getPlanDisplayName(currentPlan)}
                        </h2>

                        <p
                          className="text-sm mt-1"
                          style={{
                            color: THEME.textMuted,
                          }}
                        >
                          {isActive
                            ? "Your plan is active. Keep creating amazing party products!"
                            : "Your current plan is not active."}
                        </p>

                      </div>
                    </div>

                    <div
                      className="flex items-center gap-6 md:gap-8 md:pl-6 md:border-l"
                      style={{
                        borderColor: THEME.primaryBorder,
                      }}
                    >
                      <div>

                        <p
                          className="text-[10px] uppercase tracking-wider font-semibold mb-2"
                          style={{ color: THEME.textDim }}
                        >
                          Account Status
                        </p>

                        <StatusBadge
                          status={
                            isActive
                              ? "active"
                              : "inactive"
                          }
                        />

                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ================= STATS ROW ================= */}

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">

                <StatCard
                  Icon={Package}
                  label="Total Subscriptions"
                  value={totalSubscriptions}
                  color="#7620e8"
                />

                <StatCard
                  Icon={CheckCircle}
                  label="Active Plans"
                  value={activeSubscriptions}
                  color="#0d9488"
                  highlight
                />

                <StatCard
                  Icon={XCircle}
                  label="Cancelled"
                  value={cancelledSubscriptions}
                  color="#dc2626"
                />

                <StatCard
                  Icon={RefreshCw}
                  label="Refunded"
                  value={refundedSubscriptions}
                  color="#c026d3"
                />

              </div>

              {/* ================= PLAN HISTORY ================= */}

              <div className="flex items-center justify-between mb-4">

                <h2
                  className="text-sm font-bold uppercase tracking-wider"
                  style={{ color: THEME.text }}
                >
                  Plan History
                </h2>

                <span
                  className="text-xs"
                  style={{ color: THEME.textMuted }}
                >
                  {totalSubscriptions} total
                </span>

              </div>

              {/* ================= SUBSCRIPTIONS ================= */}

              <div className="space-y-4">

                {allPlans.length > 0 ? (
                  allPlans.map((plan, index) => {

                    const planName =
                      getPlanDisplayName(plan);

                    const planColor =
                      getPlanColor(
                        plan.planId,
                        planName
                      );

                    const statusMeta =
                      getStatusMeta(plan.status);

                    const isCurrent =
                      isCurrentPlan(plan, currentPlan);

                    const startDate =
                      plan.purchaseDate ||
                      plan.createdAt ||
                      plan.startDate ||
                      null;

                    const source =
                      plan.source || "N/A";

                    const transactionId =
                      plan.transactionId ||
                      plan.transaction_id ||
                      "N/A";

                    return (
                      <div
                        key={
                          plan._id ||
                          plan.transactionId ||
                          `${plan.planId}-${index}`
                        }

                        className="rounded-xl overflow-hidden shadow-sm transition-all duration-200 hover:-translate-y-0.5"

                        style={
                          isCurrent
                            ? {
                                background:
                                  "linear-gradient(180deg, #ffffff, #f7f2ff)",

                                border:
                                  "1.5px solid rgba(118,32,232,.55)",

                                boxShadow:
                                  "0 0 0 4px rgba(118,32,232,.08), 0 10px 30px rgba(80,40,160,.12)",
                              }
                            : {
                                background: THEME.panel,

                                border: `1px solid ${THEME.border}`,
                              }
                        }
                      >

                        {/* ============ PLAN HEADER ============ */}

                        <div
                          className="px-4 md:px-6 py-4 flex flex-wrap items-center justify-between gap-3"

                          style={{
                            borderBottom: `1px solid ${THEME.border}`,
                          }}
                        >

                          <div className="flex items-center gap-3 min-w-0">

                            <div
                              className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"

                              style={{
                                background: planColor.bg,

                                border: `1px solid ${planColor.border}`,
                              }}
                            >
                              <PlanIcon
                                planId={plan.planId}
                                planName={planName}
                                size={21}
                              />
                            </div>

                            <div className="min-w-0">

                              <h3
                                className="text-sm md:text-base font-semibold flex flex-wrap items-center gap-2"

                                style={{
                                  color: THEME.text,
                                }}
                              >
                                {planName}

                                {isCurrent && (
                                  <span
                                    className="px-2 py-0.5 text-[10px] font-bold rounded-full inline-flex items-center gap-1 text-white"

                                    style={{
                                      background:
                                        "linear-gradient(100deg, #d634ef, #8e15e5)",

                                      boxShadow:
                                        "0 2px 8px rgba(118,32,232,.3)",
                                    }}
                                  >
                                    <Zap
                                      size={10}
                                      className="fill-current"
                                    />

                                    Current
                                  </span>
                                )}

                              </h3>

                              <div className="flex flex-wrap items-center gap-3 mt-1">

                                <p
                                  className="text-xs flex items-center gap-1"

                                  style={{
                                    color: THEME.textMuted,
                                  }}
                                >
                                  <Hash size={11} />

                                  Plan ID:{" "}
                                  {Array.isArray(plan.planId)
                                    ? plan.planId.join(", ")
                                    : plan.planId ?? "N/A"}
                                </p>

                                <span
                                  className="w-1 h-1 rounded-full"

                                  style={{
                                    background:
                                      THEME.textDim,
                                  }}
                                />

                                <p
                                  className="text-xs flex items-center gap-1"

                                  style={{
                                    color: THEME.textMuted,
                                  }}
                                >
                                  <Package size={11} />

                                  {getValidity(plan)}
                                </p>

                              </div>
                            </div>
                          </div>

                          <StatusBadge
                            status={plan.status}
                          />

                        </div>

                        {/* ============ PLAN DETAILS ============ */}

                        <div className="px-4 md:px-6 py-4">

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                            {/* LEFT COLUMN */}

                            <div className="space-y-2.5">

                              <DetailItem
                                Icon={Calendar}
                                label="Purchased On"
                                value={formatDate(startDate)}
                                color="#d634ef"
                              />

                              <DetailItem
                                Icon={CalendarDays}
                                label="Valid Until"
                                value={getExpiryDate(plan)}
                                color="#0d9488"
                              />

                            </div>

                            {/* RIGHT COLUMN */}

                            <div className="space-y-2.5">

                              <DetailItem
                                Icon={Tag}
                                label="Purchase Source"
                                value={source}
                                color="#7620e8"
                              />

                              <DetailItem
                                Icon={Hash}
                                label="Transaction ID"
                                value={transactionId}
                                color="#d634ef"
                                mono
                              />

                            </div>
                          </div>

                          {/* ============ STATUS MESSAGE ============ */}

                          <div
                            className="mt-4 pt-4"

                            style={{
                              borderTop: `1px solid ${THEME.border}`,
                            }}
                          >

                            <div
                              className="flex items-start gap-2.5 p-3 rounded-xl"

                              style={{
                                background:
                                  "rgba(247,242,255,.8)",

                                border: `1px solid ${THEME.primaryBorder}`,
                              }}
                            >

                              <div
                                className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"

                                style={{
                                  background:
                                    "rgba(118,32,232,.12)",

                                  border:
                                    "1px solid rgba(118,32,232,.3)",
                                }}
                              >
                                <Info
                                  size={15}
                                  color={THEME.primarySoft}
                                />
                              </div>

                              <div>

                                <p
                                  className="text-[10px] font-semibold uppercase tracking-wider mb-1"

                                  style={{
                                    color: THEME.textDim,
                                  }}
                                >
                                  Status Message
                                </p>

                                <p
                                  className="text-xs leading-relaxed"

                                  style={{
                                    color: THEME.textMuted,
                                  }}
                                >
                                  {statusMeta.message}
                                </p>

                              </div>
                            </div>
                          </div>

                        </div>
                      </div>
                    );
                  })
                ) : (

                  <div
                    className="rounded-xl p-12 text-center"

                    style={{
                      background: THEME.panel,
                      border: `1px solid ${THEME.border}`,
                    }}
                  >

                    <Package
                      size={48}
                      className="mx-auto mb-4"

                      style={{
                        color: THEME.textDim,
                        opacity: 0.4,
                      }}
                    />

                    <p
                      className="text-sm font-semibold"

                      style={{
                        color: THEME.text,
                      }}
                    >
                      No Plan History Found
                    </p>

                    <p
                      className="text-xs mt-2"

                      style={{
                        color: THEME.textMuted,
                      }}
                    >
                      Your purchased plans will appear here.
                    </p>

                  </div>
                )}
              </div>

              {/* ================= UPGRADE CTA ================= */}

              <div
                className="relative overflow-hidden rounded-2xl mt-8 p-5 md:p-6"

                style={{
                  background:
                    "linear-gradient(110deg, #fbf4ff 0%, #f3eaff 100%)",

                  border: `1px solid ${THEME.primaryBorder}`,
                }}
              >

                <div
                  className="absolute w-48 h-48 rounded-full blur-3xl -right-10 -top-20 pointer-events-none"

                  style={{
                    background: "rgba(214,52,239,.15)",
                  }}
                />

                <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4">

                  <div className="flex items-center gap-4">

                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"

                      style={{
                        background: THEME.gradient,
                        boxShadow:
                          "0 6px 20px rgba(118,32,232,.25)",
                      }}
                    >
                      <Crown
                        size={23}
                        color="#ffffff"
                      />
                    </div>

                    <div>

                      <h3
                        className="font-bold text-base"

                        style={{
                          color: THEME.text,
                        }}
                      >
                        Unlock More Creative Power
                      </h3>

                      <p
                        className="text-xs md:text-sm mt-1"

                        style={{
                          color: THEME.textMuted,
                        }}
                      >
                        Explore premium tools, unlimited
                        creation plans, and digital party
                        product resources.
                      </p>

                    </div>
                  </div>

                  <button
                    onClick={openUpgrades}

                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white whitespace-nowrap transition-all hover:-translate-y-0.5 hover:brightness-110"

                    style={{
                      background: THEME.gradient,

                      boxShadow:
                        "0 6px 20px rgba(118,32,232,.3)",
                    }}
                  >
                    <Sparkles size={16} />

                    Explore Upgrades

                    <ArrowRight size={16} />
                  </button>

                </div>
              </div>

              {/* ================= SUPPORT FOOTER ================= */}

              <div className="mt-8 mb-4 flex items-center justify-center gap-2 text-center">

                <Headphones
                  size={15}

                  style={{
                    color: THEME.primarySoft,
                  }}
                />

                <p
                  className="text-xs"

                  style={{
                    color: THEME.textMuted,
                  }}
                >
                  Need help with your subscriptions?{" "}

                  <button
                    onClick={() => navigate("/support")}

                    className="font-semibold hover:underline"

                    style={{
                      color: THEME.primary,
                    }}
                  >
                    Contact Support
                  </button>
                </p>

              </div>

            </div>
          )}

        </main>
      </div>
    </div>
  );
};

export default Subscription;
