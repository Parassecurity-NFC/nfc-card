(() => {
  const BUSINESS = {
    name: "Paras Security Systems",
    phone: "+919821980899",
    phoneDisplay: "+91 98219 80899",
    email: "parassecuritysystems@gmail.com",
    website: "https://parassecurity.in/index.html",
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

  // Share card
  const shareUrl =
    window.location.protocol === "file:"
      ? BUSINESS.website
      : window.location.href;

  document.getElementById("btnShareCard")?.addEventListener("click", async () => {
    const shareData = {
      title: BUSINESS.name,
      text: "Check out Paras Security Systems — Smart Surveillance, Fire Detection & Automation in Mumbai.",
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

  // QR Code generation
  const qrContainer = document.getElementById("qrcode");
  const qrUrlDisplay = document.getElementById("qrUrlDisplay");
  if (qrUrlDisplay) qrUrlDisplay.textContent = shareUrl;

  if (qrContainer && typeof QRCode !== "undefined") {
    new QRCode(qrContainer, {
      text: shareUrl,
      width: 176,
      height: 176,
      colorDark: "#0D305C",
      colorLight: "#FFFFFF",
      correctLevel: QRCode.CorrectLevel.M,
    });
  }

  // Download QR image
  document.getElementById("btnDownloadQr")?.addEventListener("click", () => {
    if (!qrContainer) return;
    const canvas = qrContainer.querySelector("canvas");
    const img = qrContainer.querySelector("img");
    const dataUrl = canvas ? canvas.toDataURL("image/png") : img?.src;
    if (!dataUrl) {
      showToast("QR code is still loading...");
      return;
    }
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = "Paras_Security_Systems_QR.png";
    document.body.appendChild(link);
    link.click();
    link.remove();
    showToast("QR code downloaded!");
  });

  // Forward via WhatsApp
  document.getElementById("btnForwardWa")?.addEventListener("click", () => {
    const input = document.getElementById("forwardPhone");
    const digits = (input?.value || "").replace(/\D/g, "");
    if (digits.length < 10) {
      showToast("Please enter a valid 10-digit number");
      input?.focus();
      return;
    }
    const target = digits.length === 10 ? `91${digits}` : digits;
    const text = `Here is the digital card for *Paras Security Systems* (CCTV, Fire Alarms, Access Control & Smart Security in Mumbai):\n${shareUrl}\nCall: ${BUSINESS.phoneDisplay}`;
    window.open(
      `https://wa.me/${target}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  });
})();
