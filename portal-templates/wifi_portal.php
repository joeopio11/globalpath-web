<?php
/**
 * Globalpath Telecom — Redesigned Customer-Facing Payment & Wi-Fi Portal
 * Drop-in replacement for /globalpathbilling0/wifi_portal.php
 *
 * Theme tokens match the Globalpath Telecom website:
 *   Background: #0b3954 | Surface: #134866 | Card: #1c5778 | Cyan Accent: #3bebf4
 *
 * Backend integration notes for initiate_payment.php:
 * - Preserves exact form field contract:
 *     method="post" action="initiate_payment.php"
 *     hidden inputs: package_name, price, validity, speed, device_limit, data_cap
 *     user input:    phone (validated Ugandan format 07XXXXXXXX)
 * - Monthly Plans tab sends BRONZE (280000), SILVER (320000), GOLD (400000), PLATINUM (750000)
 *   with validity="30 Days". Ensure initiate_payment.php whitelist/lookup accepts those 4 monthly SKUs
 *   or route Monthly Plans to subscription_portal.php if handled separately.
 */
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Globalpath Telecom · Pay &amp; Buy Wi-Fi Voucher</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg: #0b3954;
      --surface: #134866;
      --card: #1c5778;
      --card-deep: rgba(7, 36, 54, 0.62);
      --cyan: #3bebf4;
      --cyan-dark: #07283b;
      --text: #ffffff;
      --muted: #b3c3cf;
      --border: rgba(255, 255, 255, 0.14);
      --border-strong: rgba(255, 255, 255, 0.24);
      --danger: #f87171;
      --mtn-bg: rgba(250, 204, 21, 0.15);
      --mtn-border: rgba(250, 204, 21, 0.45);
      --mtn-text: #fde047;
      --airtel-bg: rgba(248, 113, 113, 0.16);
      --airtel-border: rgba(248, 113, 113, 0.45);
      --airtel-text: #fca5a5;
    }

    *, *::before, *::after {
      box-sizing: border-box;
    }

    html, body {
      margin: 0;
      padding: 0;
      background-color: var(--bg);
      color: var(--text);
      font-family: "Inter", system-ui, -apple-system, sans-serif;
      -webkit-font-smoothing: antialiased;
      overflow-x: hidden;
    }

    a {
      color: inherit;
      text-decoration: none;
    }

    .container {
      width: 100%;
      max-width: 1180px;
      margin: 0 auto;
      padding: 0 20px;
    }

    /* Header & Utility Bar */
    .utility-bar {
      background: rgba(7, 36, 54, 0.9);
      border-bottom: 1px solid var(--border);
      font-size: 12px;
      color: var(--muted);
    }

    .utility-inner {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 8px 0;
    }

    .badge-247 {
      display: inline-flex;
      align-items: center;
      padding: 2px 10px;
      border-radius: 999px;
      background: var(--cyan);
      color: var(--cyan-dark);
      font-weight: 700;
      font-size: 11px;
    }

    .nav-header {
      background: rgba(11, 57, 84, 0.92);
      border-bottom: 1px solid var(--border);
      position: sticky;
      top: 0;
      z-index: 40;
      backdrop-filter: blur(10px);
    }

    .nav-inner {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      padding: 14px 0;
    }

    .brand {
      display: flex;
      flex-direction: column;
      line-height: 1.05;
    }

    .brand-main {
      font-family: "Plus Jakarta Sans", sans-serif;
      font-size: 20px;
      font-weight: 800;
      letter-spacing: 0.04em;
      color: var(--cyan);
    }

    .brand-sub {
      font-size: 10px;
      letter-spacing: 0.28em;
      text-transform: uppercase;
      color: var(--muted);
      margin-top: 2px;
    }

    .nav-links {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }

    .nav-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 14px;
      border-radius: 999px;
      border: 1px solid var(--border-strong);
      background: rgba(255, 255, 255, 0.04);
      font-size: 13px;
      font-weight: 600;
      color: var(--text);
      transition: border-color 0.2s, color 0.2s;
    }

    .nav-pill:hover {
      border-color: var(--cyan);
      color: var(--cyan);
    }

    .nav-pill.active {
      background: var(--cyan);
      color: var(--cyan-dark);
      border-color: var(--cyan);
    }

    /* Hero */
    .hero {
      padding: 44px 0 32px;
      border-bottom: 1px solid var(--border);
    }

    .kicker {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--cyan);
      margin-bottom: 10px;
    }

    .hero h1 {
      font-family: "Plus Jakarta Sans", sans-serif;
      font-size: clamp(28px, 4vw, 44px);
      line-height: 1.08;
      margin: 0 0 12px;
      font-weight: 800;
    }

    .hero h1 span {
      color: var(--cyan);
    }

    .hero p {
      margin: 0;
      max-width: 660px;
      color: var(--muted);
      font-size: 15px;
      line-height: 1.6;
    }

    /* Tabs + Main Layout */
    .main-section {
      background: rgba(19, 72, 102, 0.45);
      padding: 36px 0 56px;
    }

    .tabs-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 24px;
    }

    .tab-group {
      display: inline-flex;
      padding: 4px;
      border-radius: 999px;
      background: var(--card-deep);
      border: 1px solid var(--border-strong);
    }

    .tab-btn {
      border: 0;
      background: transparent;
      color: var(--muted);
      font-weight: 600;
      font-size: 13px;
      padding: 9px 18px;
      border-radius: 999px;
      cursor: pointer;
      transition: background 0.2s, color 0.2s;
    }

    .tab-btn.active {
      background: var(--cyan);
      color: var(--cyan-dark);
    }

    .provider-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      font-size: 12px;
      color: var(--muted);
    }

    .chip {
      padding: 5px 11px;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: rgba(255, 255, 255, 0.04);
    }

    .checkout-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 28px;
      align-items: start;
    }

    @media (min-width: 960px) {
      .checkout-grid {
        grid-template-columns: 7fr 5fr;
      }
    }

    .section-title {
      font-family: "Plus Jakarta Sans", sans-serif;
      font-size: 22px;
      margin: 0 0 6px;
    }

    .section-sub {
      margin: 0 0 18px;
      font-size: 13.5px;
      color: var(--muted);
    }

    /* Cards Grid */
    .cards-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 14px;
    }

    @media (min-width: 600px) {
      .cards-grid.vouchers {
        grid-template-columns: repeat(3, 1fr);
      }
      .cards-grid.monthly {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    .hidden {
      display: none !important;
    }

    .pack-card {
      text-align: left;
      border: 1px solid var(--border-strong);
      border-radius: 18px;
      background: rgba(28, 87, 120, 0.55);
      padding: 18px;
      color: var(--text);
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 12px;
      transition: border-color 0.2s, background 0.2s, box-shadow 0.2s;
    }

    .pack-card:hover {
      border-color: rgba(255, 255, 255, 0.42);
    }

    .pack-card.selected {
      border-color: var(--cyan);
      background: rgba(59, 235, 244, 0.12);
      box-shadow: 0 0 0 1px var(--cyan);
    }

    .pack-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .pack-name {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-weight: 700;
      font-size: 15px;
    }

    .dot {
      width: 11px;
      height: 11px;
      border-radius: 999px;
      flex-shrink: 0;
    }

    .dot-bronze { background: linear-gradient(135deg, #e2a77b, #9b5e34); }
    .dot-silver { background: linear-gradient(135deg, #f0f4f8, #8ea3b4); }
    .dot-gold { background: linear-gradient(135deg, #f8d774, #c79124); }
    .dot-platinum { background: linear-gradient(135deg, #b4f7fc, #3bebf4); }

    .pack-badge {
      font-size: 10px;
      font-weight: 700;
      padding: 2px 8px;
      border-radius: 999px;
      background: var(--cyan);
      color: var(--cyan-dark);
      white-space: nowrap;
    }

    .pack-meta {
      list-style: none;
      padding: 0;
      margin: 0;
      font-size: 12.5px;
      color: var(--muted);
      display: flex;
      flex-direction: column;
      gap: 5px;
    }

    .pack-meta li {
      display: flex;
      justify-content: space-between;
      gap: 8px;
    }

    .pack-meta strong {
      color: var(--text);
    }

    .pack-speed {
      display: flex;
      align-items: baseline;
      gap: 6px;
    }

    .pack-speed .upto {
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.12em;
      color: var(--muted);
    }

    .pack-speed .num {
      font-family: "Plus Jakarta Sans", sans-serif;
      font-size: 28px;
      font-weight: 800;
    }

    .pack-speed .unit {
      font-size: 12px;
      color: var(--muted);
    }

    .pack-desc {
      margin: 0;
      font-size: 12px;
      color: var(--muted);
      line-height: 1.45;
    }

    .pack-price-row {
      margin-top: auto;
      padding-top: 10px;
      border-top: 1px solid var(--border);
      display: flex;
      align-items: baseline;
      justify-content: space-between;
    }

    .pack-price {
      font-size: 18px;
      font-weight: 800;
      color: var(--cyan);
    }

    .pack-period {
      font-size: 11px;
      color: var(--muted);
    }

    /* Checkout Panel */
    .checkout-panel {
      border-radius: 24px;
      border: 1px solid var(--border-strong);
      background: rgba(28, 87, 120, 0.7);
      padding: 24px;
      box-shadow: 0 20px 44px -18px rgba(4, 18, 28, 0.7);
    }

    .summary-box {
      border-radius: 14px;
      border: 1px solid var(--border-strong);
      background: var(--card-deep);
      padding: 14px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin: 14px 0 18px;
    }

    .summary-name {
      font-size: 14px;
      font-weight: 700;
    }

    .summary-spec {
      font-size: 12px;
      color: var(--muted);
      margin-top: 2px;
    }

    .summary-total {
      text-align: right;
      flex-shrink: 0;
    }

    .summary-total .amt {
      font-size: 19px;
      font-weight: 800;
      color: var(--cyan);
    }

    .summary-total .per {
      font-size: 11px;
      color: var(--muted);
    }

    .field-group {
      margin-bottom: 16px;
    }

    .field-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 6px;
    }

    label {
      font-size: 12.5px;
      font-weight: 600;
    }

    .carrier-badge {
      display: inline-block;
      font-size: 10.5px;
      font-weight: 700;
      padding: 2px 9px;
      border-radius: 999px;
      border: 1px solid var(--border);
      color: var(--muted);
    }

    .carrier-badge.mtn {
      background: var(--mtn-bg);
      border-color: var(--mtn-border);
      color: var(--mtn-text);
    }

    .carrier-badge.airtel {
      background: var(--airtel-bg);
      border-color: var(--airtel-border);
      color: var(--airtel-text);
    }

    input[type="tel"], input[type="text"] {
      width: 100%;
      padding: 12px 14px;
      border-radius: 12px;
      border: 1px solid var(--border-strong);
      background: rgba(7, 36, 54, 0.75);
      color: var(--text);
      font-size: 14px;
      outline: none;
    }

    input[type="tel"]:focus, input[type="text"]:focus {
      border-color: var(--cyan);
    }

    .field-hint {
      font-size: 11.5px;
      color: var(--muted);
      margin-top: 6px;
    }

    .field-error {
      font-size: 12px;
      color: var(--danger);
      margin-top: 6px;
      display: none;
    }

    .submit-btn {
      width: 100%;
      border: 0;
      border-radius: 999px;
      background: var(--cyan);
      color: var(--cyan-dark);
      font-weight: 700;
      font-size: 14.5px;
      padding: 14px 20px;
      cursor: pointer;
      transition: opacity 0.2s;
    }

    .submit-btn:hover {
      opacity: 0.9;
    }

    .help-line {
      margin: 14px 0 0;
      font-size: 12px;
      text-align: center;
      color: var(--muted);
      line-height: 1.5;
    }

    .help-line a {
      color: var(--cyan);
      font-weight: 600;
    }

    /* Steps Strip */
    .steps-grid {
      margin-top: 28px;
      display: grid;
      grid-template-columns: 1fr;
      gap: 14px;
    }

    @media (min-width: 760px) {
      .steps-grid {
        grid-template-columns: repeat(3, 1fr);
      }
    }

    .step-card {
      border-radius: 16px;
      border: 1px solid var(--border);
      background: rgba(255, 255, 255, 0.03);
      padding: 16px 18px;
    }

    .step-card strong {
      display: block;
      font-size: 13px;
      margin-bottom: 4px;
    }

    .step-card p {
      margin: 0;
      font-size: 12px;
      color: var(--muted);
      line-height: 1.5;
    }

    /* Footer */
    footer {
      border-top: 1px solid var(--border);
      background: #082b40;
      padding: 32px 0;
      font-size: 12.5px;
      color: var(--muted);
    }

    .footer-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 20px;
    }

    @media (min-width: 760px) {
      .footer-grid {
        grid-template-columns: repeat(4, 1fr);
      }
    }

    .footer-grid h4 {
      margin: 0 0 8px;
      font-size: 11px;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--cyan);
    }

    .footer-grid p, .footer-grid a {
      margin: 0 0 4px;
      display: block;
      line-height: 1.5;
    }
  </style>
</head>
<body>

  <!-- Top Utility Bar -->
  <div class="utility-bar">
    <div class="container utility-inner">
      <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
        <span class="badge-247">24/7 Support</span>
        <a href="tel:+256393248554">Lira: +256 393 248 554</a>
        <a href="tel:+256393247852">Gulu: +256 393 247 852</a>
      </div>
      <div>
        <a href="mailto:info@globalpath.net">info@globalpath.net</a>
      </div>
    </div>
  </div>

  <!-- Main Header -->
  <header class="nav-header">
    <div class="container nav-inner">
      <a href="https://globalpath.net/" class="brand">
        <span class="brand-main">GLOBALPATH</span>
        <span class="brand-sub">TELECOM</span>
      </a>
      <nav class="nav-links" aria-label="Billing portal navigation">
        <a href="/globalpathbilling0/connect.php" class="nav-pill">Login to Wi-Fi</a>
        <a href="/globalpathbilling0/see_voucher.php" class="nav-pill">My Voucher</a>
        <a href="/globalpathbilling0/wifi_portal.php" class="nav-pill active">Buy &amp; Pay</a>
        <a href="/globalpathbilling0/subscription_portal.php" class="nav-pill">Client Portal</a>
      </nav>
    </div>
  </header>

  <!-- Hero -->
  <section class="hero">
    <div class="container">
      <div class="kicker">GLOBALPATH TELECOM · BILLING &amp; WI-FI PORTAL</div>
      <h1>Unlimited internet. <span>Pay in seconds.</span></h1>
      <p>
        Purchase an instant unlimited Wi-Fi voucher or settle your monthly Globalpath business subscription using MTN MoMo or Airtel Money.
      </p>
    </div>
  </section>

  <!-- Main Checkout Section -->
  <main class="main-section">
    <div class="container">
      <div class="tabs-bar">
        <div class="tab-group" role="tablist" aria-label="Package category">
          <button type="button" class="tab-btn active" id="tabVouchers" role="tab" aria-selected="true">
            Wi-Fi Vouchers
          </button>
          <button type="button" class="tab-btn" id="tabMonthly" role="tab" aria-selected="false">
            Monthly Internet Plans
          </button>
        </div>
        <div class="provider-chips">
          <span class="chip">MTN MoMo (077 / 078 / 076)</span>
          <span class="chip">Airtel Money (070 / 075)</span>
          <span class="chip">Unlimited Data</span>
        </div>
      </div>

      <div class="checkout-grid">
        <!-- Step 1: Select Package -->
        <div>
          <div class="kicker">STEP 1 · SELECT A PACKAGE</div>
          <h2 class="section-title" id="step1Heading">Choose your Wi-Fi pass</h2>
          <p class="section-sub" id="step1Sub">
            Click a package below, enter your Mobile Money number once, and approve the PIN prompt on your phone.
          </p>

          <!-- Wi-Fi Vouchers Grid -->
          <div class="cards-grid vouchers" id="vouchersGrid">
            <button
              type="button"
              class="pack-card"
              data-group="vouchers"
              data-package-name="12 Hours Package"
              data-display-name="12 Hours Pass"
              data-price="600"
              data-price-display="UGX 600"
              data-validity="12 Hours"
              data-validity-display="12 Hours"
              data-speed="Auto"
              data-device-limit="1 Device"
              data-data-cap="Unlimited"
              data-period="one-time"
              data-spec="12 Hours · Auto speed · 1 Device · Unlimited"
            >
              <div class="pack-top">
                <span class="pack-name">12 Hours Pass</span>
              </div>
              <ul class="pack-meta">
                <li><span>Duration</span><strong>12 Hours</strong></li>
                <li><span>Speed</span><strong>Auto</strong></li>
                <li><span>Data Cap</span><strong>Unlimited</strong></li>
                <li><span>Access</span><strong>1 Device</strong></li>
              </ul>
              <div class="pack-price-row">
                <span class="pack-price">UGX 600</span>
                <span class="pack-period">Select</span>
              </div>
            </button>

            <button
              type="button"
              class="pack-card selected"
              data-group="vouchers"
              data-package-name="24 Hours Package"
              data-display-name="24 Hours Pass"
              data-price="1000"
              data-price-display="UGX 1,000"
              data-validity="1 Day"
              data-validity-display="24 Hours"
              data-speed="Auto"
              data-device-limit="1 Device"
              data-data-cap="Unlimited"
              data-period="one-time"
              data-spec="24 Hours · Auto speed · 1 Device · Unlimited"
            >
              <div class="pack-top">
                <span class="pack-name">24 Hours Pass</span>
                <span class="pack-badge">Popular</span>
              </div>
              <ul class="pack-meta">
                <li><span>Duration</span><strong>24 Hours</strong></li>
                <li><span>Speed</span><strong>Auto</strong></li>
                <li><span>Data Cap</span><strong>Unlimited</strong></li>
                <li><span>Access</span><strong>1 Device</strong></li>
              </ul>
              <div class="pack-price-row">
                <span class="pack-price">UGX 1,000</span>
                <span class="pack-period">Selected</span>
              </div>
            </button>

            <button
              type="button"
              class="pack-card"
              data-group="vouchers"
              data-package-name="30 Days Package"
              data-display-name="30 Days Pass"
              data-price="25000"
              data-price-display="UGX 25,000"
              data-validity="30 Days"
              data-validity-display="30 Days"
              data-speed="Auto"
              data-device-limit="1 Device"
              data-data-cap="Unlimited"
              data-period="one-time"
              data-spec="30 Days · Auto speed · 1 Device · Unlimited"
            >
              <div class="pack-top">
                <span class="pack-name">30 Days Pass</span>
                <span class="pack-badge">Best Value</span>
              </div>
              <ul class="pack-meta">
                <li><span>Duration</span><strong>30 Days</strong></li>
                <li><span>Speed</span><strong>Auto</strong></li>
                <li><span>Data Cap</span><strong>Unlimited</strong></li>
                <li><span>Access</span><strong>1 Device</strong></li>
              </ul>
              <div class="pack-price-row">
                <span class="pack-price">UGX 25,000</span>
                <span class="pack-period">Select</span>
              </div>
            </button>
          </div>

          <!-- Monthly Business Plans Grid (Updated Website Packages) -->
          <div class="cards-grid monthly hidden" id="monthlyGrid">
            <button
              type="button"
              class="pack-card"
              data-group="monthly"
              data-package-name="BRONZE"
              data-display-name="BRONZE (25 Mbps)"
              data-price="280000"
              data-price-display="UGX 280,000"
              data-validity="30 Days"
              data-validity-display="30 Days"
              data-speed="25 Mbps"
              data-device-limit="5-7 Workers"
              data-data-cap="Unlimited"
              data-period="per month"
              data-spec="UP TO 25 Mbps · Unlimited monthly data"
            >
              <div class="pack-top">
                <span class="pack-name"><span class="dot dot-bronze"></span> BRONZE</span>
              </div>
              <div class="pack-speed">
                <span class="upto">UP TO</span>
                <span class="num">25</span>
                <span class="unit">Mbps</span>
              </div>
              <p class="pack-desc">Small office supporting 5 to 7 workers</p>
              <div class="pack-price-row">
                <span class="pack-price">UGX 280,000</span>
                <span class="pack-period">per month</span>
              </div>
            </button>

            <button
              type="button"
              class="pack-card"
              data-group="monthly"
              data-package-name="SILVER"
              data-display-name="SILVER (30 Mbps)"
              data-price="320000"
              data-price-display="UGX 320,000"
              data-validity="30 Days"
              data-validity-display="30 Days"
              data-speed="30 Mbps"
              data-device-limit="8-10 Workers"
              data-data-cap="Unlimited"
              data-period="per month"
              data-spec="UP TO 30 Mbps · Unlimited monthly data"
            >
              <div class="pack-top">
                <span class="pack-name"><span class="dot dot-silver"></span> SILVER</span>
                <span class="pack-badge">Recommended</span>
              </div>
              <div class="pack-speed">
                <span class="upto">UP TO</span>
                <span class="num">30</span>
                <span class="unit">Mbps</span>
              </div>
              <p class="pack-desc">Small/Medium office supporting 8 to 10 workers</p>
              <div class="pack-price-row">
                <span class="pack-price">UGX 320,000</span>
                <span class="pack-period">per month</span>
              </div>
            </button>

            <button
              type="button"
              class="pack-card"
              data-group="monthly"
              data-package-name="GOLD"
              data-display-name="GOLD (50 Mbps)"
              data-price="400000"
              data-price-display="UGX 400,000"
              data-validity="30 Days"
              data-validity-display="30 Days"
              data-speed="50 Mbps"
              data-device-limit="11-16 Workers"
              data-data-cap="Unlimited"
              data-period="per month"
              data-spec="UP TO 50 Mbps · Unlimited monthly data"
            >
              <div class="pack-top">
                <span class="pack-name"><span class="dot dot-gold"></span> GOLD</span>
              </div>
              <div class="pack-speed">
                <span class="upto">UP TO</span>
                <span class="num">50</span>
                <span class="unit">Mbps</span>
              </div>
              <p class="pack-desc">Medium office supporting 11 to 16 workers</p>
              <div class="pack-price-row">
                <span class="pack-price">UGX 400,000</span>
                <span class="pack-period">per month</span>
              </div>
            </button>

            <button
              type="button"
              class="pack-card"
              data-group="monthly"
              data-package-name="PLATINUM"
              data-display-name="PLATINUM (100 Mbps)"
              data-price="750000"
              data-price-display="UGX 750,000"
              data-validity="30 Days"
              data-validity-display="30 Days"
              data-speed="100 Mbps"
              data-device-limit="25-35 Workers"
              data-data-cap="Unlimited"
              data-period="per month"
              data-spec="UP TO 100 Mbps · Unlimited monthly data"
            >
              <div class="pack-top">
                <span class="pack-name"><span class="dot dot-platinum"></span> PLATINUM</span>
              </div>
              <div class="pack-speed">
                <span class="upto">UP TO</span>
                <span class="num">100</span>
                <span class="unit">Mbps</span>
              </div>
              <p class="pack-desc">Medium/Large office supporting 25 to 35 workers</p>
              <div class="pack-price-row">
                <span class="pack-price">UGX 750,000</span>
                <span class="pack-period">per month</span>
              </div>
            </button>
          </div>
        </div>

        <!-- Step 2: Unified Payment Form -->
        <aside class="checkout-panel">
          <div class="kicker">STEP 2 · MOBILE MONEY CHECKOUT</div>
          <h3 style="margin:0;font-family:'Plus Jakarta Sans',sans-serif;font-size:20px;">Order summary</h3>

          <div class="summary-box">
            <div>
              <div class="summary-name" id="summaryName">24 Hours Pass</div>
              <div class="summary-spec" id="summarySpec">24 Hours · Auto speed · 1 Device · Unlimited</div>
            </div>
            <div class="summary-total">
              <div class="amt" id="summaryPrice">UGX 1,000</div>
              <div class="per" id="summaryPeriod">one-time</div>
            </div>
          </div>

          <form id="gpPaymentForm" method="post" action="initiate_payment.php" novalidate>
            <input type="hidden" name="package_name" id="fPackageName" value="24 Hours Package" />
            <input type="hidden" name="price" id="fPrice" value="1000" />
            <input type="hidden" name="validity" id="fValidity" value="1 Day" />
            <input type="hidden" name="speed" id="fSpeed" value="Auto" />
            <input type="hidden" name="device_limit" id="fDeviceLimit" value="1 Device" />
            <input type="hidden" name="data_cap" id="fDataCap" value="Unlimited" />

            <div class="field-group">
              <div class="field-header">
                <label for="phoneInput">Phone Number (MTN or Airtel)*</label>
                <span class="carrier-badge" id="carrierBadge">Auto-detect</span>
              </div>
              <input
                type="tel"
                inputmode="numeric"
                autocomplete="tel"
                name="phone"
                id="phoneInput"
                placeholder="e.g. 0772123456"
                required
              />
              <div class="field-hint">Enter 10 digits (e.g. 077xxxxxxx or 070xxxxxxx). Leading zero is preserved.</div>
              <div class="field-error" id="phoneError">
                Please enter a valid Ugandan MTN or Airtel number (e.g. 0772123456).
              </div>
            </div>

            <button type="submit" class="submit-btn" id="submitBtn">
              Initiate Payment · UGX 1,000
            </button>
          </form>

          <p class="help-line">
            Paid without seeing your voucher? Check <a href="/globalpathbilling0/see_voucher.php">My Voucher</a> or WhatsApp
            <a href="https://wa.me/256393248554" target="_blank" rel="noopener">+256 393 248 554</a>.
          </p>
        </aside>
      </div>

      <!-- How Payment Works -->
      <div class="steps-grid">
        <div class="step-card">
          <strong>1. Select your package</strong>
          <p>Switch cleanly between instant Wi-Fi vouchers and monthly business plans from BRONZE to PLATINUM.</p>
        </div>
        <div class="step-card">
          <strong>2. Confirm your Mobile Money PIN</strong>
          <p>Tap Initiate Payment and approve the secure USSD PIN prompt sent directly to your phone.</p>
        </div>
        <div class="step-card">
          <strong>3. Connect immediately</strong>
          <p>Receive your voucher code or renewal confirmation by SMS and go online without interruptions.</p>
        </div>
      </div>
    </div>
  </main>

  <!-- Branded Footer -->
  <footer>
    <div class="container footer-grid">
      <div>
        <h4>GLOBALPATH TELECOM</h4>
        <p>Global-standard internet. Built for Uganda.</p>
        <p>Support available 24/7 · Offices Mon-Sat</p>
      </div>
      <div>
        <h4>LIRA OFFICE</h4>
        <p>Juba Road, Lira City West</p>
        <a href="tel:+256393248554">+256 393 248 554</a>
      </div>
      <div>
        <h4>GULU OFFICE</h4>
        <p>Housing Finance Building, 3rd Floor, Acholi Road, Gulu City</p>
        <a href="tel:+256393247852">+256 393 247 852</a>
      </div>
      <div>
        <h4>JINJA OFFICE</h4>
        <p>Igar Plaza, Main Street, Jinja City</p>
        <a href="mailto:info@globalpath.net">info@globalpath.net</a>
      </div>
    </div>
  </footer>

  <script>
    (function () {
      var tabVouchers = document.getElementById("tabVouchers");
      var tabMonthly = document.getElementById("tabMonthly");
      var vouchersGrid = document.getElementById("vouchersGrid");
      var monthlyGrid = document.getElementById("monthlyGrid");
      var step1Heading = document.getElementById("step1Heading");
      var step1Sub = document.getElementById("step1Sub");
      var cards = document.querySelectorAll(".pack-card");

      var fPackageName = document.getElementById("fPackageName");
      var fPrice = document.getElementById("fPrice");
      var fValidity = document.getElementById("fValidity");
      var fSpeed = document.getElementById("fSpeed");
      var fDeviceLimit = document.getElementById("fDeviceLimit");
      var fDataCap = document.getElementById("fDataCap");

      var summaryName = document.getElementById("summaryName");
      var summarySpec = document.getElementById("summarySpec");
      var summaryPrice = document.getElementById("summaryPrice");
      var summaryPeriod = document.getElementById("summaryPeriod");
      var submitBtn = document.getElementById("submitBtn");

      var phoneInput = document.getElementById("phoneInput");
      var carrierBadge = document.getElementById("carrierBadge");
      var phoneError = document.getElementById("phoneError");
      var form = document.getElementById("gpPaymentForm");

      function selectCard(card) {
        var group = card.getAttribute("data-group");
        cards.forEach(function (c) {
          c.classList.remove("selected");
          if (c.getAttribute("data-group") === "vouchers") {
            var pEl = c.querySelector(".pack-period");
            if (pEl) pEl.textContent = "Select";
          }
        });
        card.classList.add("selected");
        if (group === "vouchers") {
          var selEl = card.querySelector(".pack-period");
          if (selEl) selEl.textContent = "Selected";
        }

        fPackageName.value = card.getAttribute("data-package-name");
        fPrice.value = card.getAttribute("data-price");
        fValidity.value = card.getAttribute("data-validity");
        fSpeed.value = card.getAttribute("data-speed");
        fDeviceLimit.value = card.getAttribute("data-device-limit");
        fDataCap.value = card.getAttribute("data-data-cap");

        summaryName.textContent = card.getAttribute("data-display-name");
        summarySpec.textContent = card.getAttribute("data-spec");
        summaryPrice.textContent = card.getAttribute("data-price-display");
        summaryPeriod.textContent = card.getAttribute("data-period");
        submitBtn.textContent = "Initiate Payment · " + card.getAttribute("data-price-display");
      }

      cards.forEach(function (card) {
        card.addEventListener("click", function () {
          selectCard(card);
        });
      });

      function switchTab(mode) {
        if (mode === "monthly") {
          tabMonthly.classList.add("active");
          tabVouchers.classList.remove("active");
          vouchersGrid.classList.add("hidden");
          monthlyGrid.classList.remove("hidden");
          step1Heading.textContent = "Choose your monthly business plan";
          step1Sub.textContent = "Published unlimited monthly packages from BRONZE (25 Mbps) to PLATINUM (100 Mbps).";
          var silver = monthlyGrid.querySelector('[data-package-name="SILVER"]') || monthlyGrid.querySelector(".pack-card");
          if (silver) selectCard(silver);
        } else {
          tabVouchers.classList.add("active");
          tabMonthly.classList.remove("active");
          monthlyGrid.classList.add("hidden");
          vouchersGrid.classList.remove("hidden");
          step1Heading.textContent = "Choose your Wi-Fi pass";
          step1Sub.textContent = "Click a package below, enter your Mobile Money number once, and approve the PIN prompt on your phone.";
          var dayPass = vouchersGrid.querySelector('[data-package-name="24 Hours Package"]') || vouchersGrid.querySelector(".pack-card");
          if (dayPass) selectCard(dayPass);
        }
      }

      tabVouchers.addEventListener("click", function () { switchTab("vouchers"); });
      tabMonthly.addEventListener("click", function () { switchTab("monthly"); });

      function normalizePhone(val) {
        var digits = val.replace(/\D/g, "");
        if (/^07\d{8}$/.test(digits)) return digits;
        if (/^2567\d{8}$/.test(digits)) return "0" + digits.slice(3);
        if (/^7\d{8}$/.test(digits)) return "0" + digits;
        return null;
      }

      phoneInput.addEventListener("input", function () {
        phoneError.style.display = "none";
        var d = phoneInput.value.replace(/\D/g, "");
        var prefix = d.startsWith("256") ? "0" + d.slice(3, 5) : d.startsWith("7") ? "0" + d.slice(0, 2) : d.slice(0, 3);
        carrierBadge.className = "carrier-badge";
        if (prefix === "077" || prefix === "078" || prefix === "076" || prefix === "079") {
          carrierBadge.classList.add("mtn");
          carrierBadge.textContent = "MTN MoMo";
        } else if (prefix === "070" || prefix === "075" || prefix === "074") {
          carrierBadge.classList.add("airtel");
          carrierBadge.textContent = "Airtel Money";
        } else {
          carrierBadge.textContent = "Auto-detect";
        }
      });

      form.addEventListener("submit", function (e) {
        var clean = normalizePhone(phoneInput.value);
        if (!clean) {
          e.preventDefault();
          phoneError.style.display = "block";
          phoneInput.focus();
          return;
        }
        phoneInput.value = clean;
      });
    })();
  </script>
</body>
</html>
