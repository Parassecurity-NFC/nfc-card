(() => {
  const BUSINESS = {
    name: "Paras Security Systems",
    phone: "+919821980899",
    phoneDisplay: "+91 98219 80899",
    email: "parassecuritysystems@gmail.com",
    website: "https://parassecurity.in/index.html",
    cardUrl: "https://card.parassecurity.in/",
    address: "Vile Parle (East), Mumbai 400057, Maharashtra, India",
    waNumber: "919821980899",
  };

  const yearEl = document.getElementById("yearNow");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Toast helper
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  // Tab switching
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  function activateTab(tabName) {
    tabBtns.forEach((btn) => {
      const isActive = btn.dataset.tab === tabName;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    tabPanels.forEach((panel) => {
      const isMatch = panel.id === `tab-${tabName}`;
      panel.classList.toggle("active", isMatch);
      panel.hidden = !isMatch;
    });
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => activateTab(btn.dataset.tab));
  });

  // Jump to Quote tab
  const btnJumpQuote = document.getElementById("btnJumpQuote");
  if (btnJumpQuote) {
    btnJumpQuote.addEventListener("click", () => {
      activateTab("quote");
      document
        .querySelector(".card-tabs")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  // Service accordions
  document.querySelectorAll(".service-accordion-header").forEach((header) => {
    header.addEventListener("click", () => {
      const item = header.closest(".service-accordion-item");
      if (!item) return;
      item.classList.toggle("open");
    });
  });

  // vCard (.vcf) download
  function downloadVCard() {
    const contactName = "Mandar Mahatre CCTV Paras Security";
    const vcardLines = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `N:;${contactName};;;`,
      `FN:${contactName}`,
      `ORG:${BUSINESS.name}`,
      "TITLE:Smart Security & Surveillance Solutions",
      `TEL;TYPE=CELL,VOICE:${BUSINESS.phone}`,
      `TEL;TYPE=WORK,VOICE:${BUSINESS.phone}`,
      `EMAIL;TYPE=WORK:${BUSINESS.email}`,
      `URL:${BUSINESS.website}`,
      "ADR;TYPE=WORK:;;Vile Parle (East);Mumbai;Maharashtra;400057;India",
      "NOTE:Services: CCTV Surveillance (HD/IP Cameras, Night Vision, Wiring & Repairs), Fire Detection & Life Safety, Access Control & Door Automation, Multi-Apartment Systems, Smart Home & Solar Systems, EPABX Communication, 24/7 Alarm Monitoring, System Consultation & Audit Reporting.",
      "END:VCARD",
    ];
    const blob = new Blob([vcardLines.join("\r\n")], {
      type: "text/vcard;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Mandar_Mahatre_Paras_Security.vcf";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast("Contact card (.vcf) downloaded!");
  }

  ["btnSaveVcard", "btnQrVcard", "btnDockSave"].forEach((id) => {
    document.getElementById(id)?.addEventListener("click", downloadVCard);
  });

  // Copy phone
  document.getElementById("btnCopyPhone")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS.phoneDisplay);
      showToast("Phone number copied!");
    } catch {
      showToast(BUSINESS.phoneDisplay);
    }
  });

  // Share card & QR target
  const shareUrl = BUSINESS.cardUrl;
  const shareMessage = [
    "🛡️ *Paras Security Systems - Digital Business Card*",
    "Smart Security & Surveillance | 25+ Years Experience",
    "Smarter Surveillance & Automation for Every Corner of Your Property.",
    "",
    "✨ *Our Core Solutions:*",
    "* CCTV Surveillance (HD/IP Cameras, Night Vision & Repairs)",
    "* Fire Detection & Life Safety Systems",
    "* Access Control, Door & Multi-Apartment Automation",
    "* Smart Home, Solar Systems & EPABX Communication",
    "",
    "📍 *Location:* Vile Parle (East), Mumbai 400057",
    `📞 *Contact:* ${BUSINESS.phoneDisplay}`,
    "🌐 *Website:* www.parassecurity.in",
    "",
    "👉 *Tap link to view full card & save contact:*",
    shareUrl,
  ].join("\n");

  document.getElementById("btnShareCard")?.addEventListener("click", async () => {
    const shareData = {
      title: BUSINESS.name,
      text: shareMessage,
      url: shareUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // User cancelled or share failed; fall back to copy
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast("Portfolio link copied!");
    } catch {
      showToast("Share: " + shareUrl);
    }
  });

  // Quote form -> WhatsApp
  document.getElementById("quoteForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("qName")?.value.trim() || "";
    const phone = document.getElementById("qPhone")?.value.trim() || "";
    const property = document.getElementById("qProperty")?.value || "";
    const service = document.getElementById("qService")?.value || "";

    const msg = [
      `Hello Paras Security Systems,`,
      `I would like to request a free quote:`,
      `• Name: ${name}`,
      `• Phone: ${phone}`,
      `• Property Type: ${property}`,
      `• System of Interest: ${service}`,
    ].join("\n");

    const waUrl = `https://wa.me/${BUSINESS.waNumber}?text=${encodeURIComponent(msg)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    showToast("Opening WhatsApp with your quote request...");
  });

  // QR Code display & download
  const qrUrlDisplay = document.getElementById("qrUrlDisplay");
  if (qrUrlDisplay) qrUrlDisplay.textContent = shareUrl;

  // Download QR image
  document.getElementById("btnDownloadQr")?.addEventListener("click", () => {
    const dataUrl = window.PARAS_CARD_ASSETS?.qr || "assets/qr-cctv.png";
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = "Paras_Security_Systems_QR.png";
    document.body.appendChild(link);
    link.click();
    link.remove();
    showToast("QR code downloaded!");
  });

  // Forward via WhatsApp
  const forwardPhoneInput = document.getElementById("forwardPhone");
  function forwardCardOnWhatsApp() {
    let digits = (forwardPhoneInput?.value || "").replace(/\D/g, "");
    if (digits.length === 11 && digits.startsWith("0")) {
      digits = digits.slice(1);
    }
    if (digits.length < 10) {
      showToast("Please enter a valid 10-digit number");
      forwardPhoneInput?.focus();
      return;
    }
    const target = digits.length === 10 ? `91${digits}` : digits;
    window.open(
      `https://wa.me/${target}?text=${encodeURIComponent(shareMessage)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  document
    .getElementById("btnForwardWa")
    ?.addEventListener("click", forwardCardOnWhatsApp);
  forwardPhoneInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      forwardCardOnWhatsApp();
    }
  });

  // 1-Click Visiting Card PNG Generator & Download
  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  async function downloadVisitingCard() {
    showToast("Generating visiting card...");
    const W = 2000;
    const H = 1140;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");

    // Navy radial background
    const bgGrad = ctx.createRadialGradient(400, 220, 60, 1000, 570, 1450);
    bgGrad.addColorStop(0, "#143B6D");
    bgGrad.addColorStop(0.55, "#0B264B");
    bgGrad.addColorStop(1, "#071B36");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle diagonal pinstripes
    ctx.save();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.025)";
    ctx.lineWidth = 2;
    for (let i = -H; i < W + H; i += 56) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + H, H);
      ctx.stroke();
    }
    ctx.restore();

    // Gold inner frame
    const pad = 40;
    const fw = W - pad * 2;
    const fh = H - pad * 2;
    ctx.strokeStyle = "#FBB209";
    ctx.lineWidth = 4;
    ctx.strokeRect(pad, pad, fw, fh);

    // 4 gold corner triangles
    const tri = 44;
    ctx.fillStyle = "#FBB209";
    const corners = [
      [[pad, pad], [pad + tri, pad], [pad, pad + tri]],
      [[W - pad, pad], [W - pad - tri, pad], [W - pad, pad + tri]],
      [[pad, H - pad], [pad + tri, H - pad], [pad, H - pad - tri]],
      [[W - pad, H - pad], [W - pad - tri, H - pad], [W - pad, H - pad - tri]],
    ];
    corners.forEach((pts) => {
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      ctx.lineTo(pts[1][0], pts[1][1]);
      ctx.lineTo(pts[2][0], pts[2][1]);
      ctx.closePath();
      ctx.fill();
    });

    // Left column: circular portrait
    const cx = 310;
    const cy = 445;
    const r = 186;
    try {
      const photoSrc =
        window.PARAS_CARD_ASSETS?.photo || "assets/owner-photo.jpg";
      const photo = await loadImage(photoSrc);
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();

      const scale = Math.max((r * 2) / photo.width, (r * 2) / photo.height);
      const dw = photo.width * scale;
      const dh = photo.height * scale;
      const dx = cx - dw / 2;
      const dy = cy - dh * 0.24;
      ctx.drawImage(photo, dx, dy, dw, dh);
      ctx.restore();
    } catch {
      ctx.fillStyle = "#0D305C";
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = "#FBB209";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();

    // Left name + pill
    ctx.textAlign = "center";
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "800 44px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("Paras Security", cx, 695);
    ctx.fillText("Systems", cx, 748);

    const pillW = 350;
    const pillH = 62;
    roundRectPath(ctx, cx - pillW / 2, 780, pillW, pillH, 31);
    ctx.fillStyle = "#FBB209";
    ctx.fill();
    ctx.fillStyle = "#071B36";
    ctx.font = "800 26px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("Smart Security Experts", cx, 820);

    // Center column
    const mx = 610;
    ctx.textAlign = "left";
    ctx.fillStyle = "#FBB209";
    ctx.font = "800 26px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("PARAS SECURITY SYSTEMS  •  25+ YEARS TRUST", mx, 220);

    ctx.fillStyle = "#CBD5E1";
    ctx.font = "italic 26px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("“Smarter Surveillance & Automation for Every Corner of Your Property.”", mx, 266);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "800 68px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("Paras Security Systems", mx, 354);

    ctx.fillStyle = "#E2E8F0";
    ctx.font = "600 29px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("CCTV  •  Fire Alarms  •  Access Control  •  Smart Home (25+ Yrs Exp)", mx, 408);

    // Gold divider
    const divGrad = ctx.createLinearGradient(mx, 0, mx + 820, 0);
    divGrad.addColorStop(0, "#FBB209");
    divGrad.addColorStop(1, "rgba(251, 178, 9, 0.08)");
    ctx.fillStyle = divGrad;
    ctx.fillRect(mx, 442, 820, 4);

    // Contact bullets
    const details = [
      BUSINESS.phoneDisplay,
      BUSINESS.email,
      "www.parassecurity.in",
      "Vile Parle (East), Mumbai 400057, India",
    ];
    details.forEach((line, idx) => {
      const y = 515 + idx * 62;
      ctx.fillStyle = "#FBB209";
      ctx.beginPath();
      ctx.arc(mx + 10, y - 10, 9, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#F8FAFC";
      ctx.font = "600 31px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(line, mx + 38, y);
    });

    // Bottom center white logo badge
    const bx = mx;
    const by = 780;
    const bw = 720;
    const bh = 210;
    roundRectPath(ctx, bx, by, bw, bh, 28);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();
    ctx.strokeStyle = "#FBB209";
    ctx.lineWidth = 4;
    ctx.stroke();

    try {
      const logoSrc =
        window.PARAS_CARD_ASSETS?.logo || "assets/paras-logo-circle.jpg";
      const logo = await loadImage(logoSrc);
      const lr = 78;
      const lx = bx + 115;
      const ly = by + bh / 2;
      ctx.save();
      ctx.beginPath();
      ctx.arc(lx, ly, lr, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(logo, lx - lr, ly - lr, lr * 2, lr * 2);
      ctx.restore();
    } catch {
      // ignore if logo fails to load
    }

    ctx.fillStyle = "#0B264B";
    ctx.font = "800 36px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("PARAS SECURITY", bx + 225, by + 98);
    ctx.fillStyle = "#B47B00";
    ctx.font = "700 24px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("SURVEILLANCE & SERVICE", bx + 225, by + 138);

    // Right column: QR box
    const qx = 1545;
    const qy = 330;
    const qs = 320;
    roundRectPath(ctx, qx, qy, qs, qs, 28);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();

    try {
      const qrSrc = window.PARAS_CARD_ASSETS?.qr || "assets/qr-cctv.png";
      const qrImg = await loadImage(qrSrc);
      ctx.drawImage(qrImg, qx + 20, qy + 20, qs - 40, qs - 40);
    } catch {
      // ignore if QR fails to load
    }

    ctx.textAlign = "center";
    ctx.fillStyle = "#FBB209";
    ctx.font = "800 28px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("SCAN TO CONNECT", qx + qs / 2, qy + qs + 62);

    // Export PNG and trigger download
    try {
      const dataUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = "Paras_Security_Visiting_Card.png";
      document.body.appendChild(link);
      link.click();
      link.remove();
      showToast("Visiting card downloaded!");
    } catch (err) {
      showToast("Unable to export image on this browser.");
    }
  }

  document
    .getElementById("btnDownloadVisitingCard")
    ?.addEventListener("click", downloadVisitingCard);
})();
