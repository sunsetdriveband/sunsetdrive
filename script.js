// ============================
// BOOKING FORM (NETLIFY FORMS)
// ============================
const bookingForm = document.getElementById("booking-form");
const bookingPopup = document.getElementById("form-popup");

if (bookingForm) {
  bookingForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(bookingForm);
    const encodedData = new URLSearchParams(formData).toString();

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encodedData
      });

      if (!response.ok) throw new Error("Submission failed");

      bookingForm.reset();
      showBookingPopup();
    } catch {
      alert("Something went wrong. Please try again or email sunsetdrive000@gmail.com.");
    }
  });
}

function showBookingPopup() {
  if (!bookingPopup) return;

  bookingPopup.style.display = "block";
  requestAnimationFrame(() => {
    bookingPopup.classList.add("show");
  });

  setTimeout(() => {
    bookingPopup.classList.remove("show");
    setTimeout(() => {
      bookingPopup.style.display = "none";
    }, 250);
  }, 3000);
}

// ============================
// EMAIL FORM (BUTTONDOWN IFRAME)
// ============================
const emailForm = document.querySelector(".email-form");
const bdIframe = document.getElementById("bd_iframe");
let emailSubmitted = false;

if (emailForm) {
  emailForm.addEventListener("submit", () => {
    emailSubmitted = true;
  });
}

if (bdIframe) {
  bdIframe.addEventListener("load", () => {
    if (!emailSubmitted) return;
    emailSubmitted = false;
    emailForm?.reset();
    openSignupModal();
  });
}

// ============================
// TICKET MODAL
// ============================
const ticketModal = document.getElementById("ticketModal");
const modalContent = document.getElementById("modalContent");

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function openModal(el) {
  if (!ticketModal || !modalContent || !el) return;

  const { date = "", venue = "", location = "", time = "", age = "", price = "", link = "" } = el.dataset;
  const cleanLink = link.trim();
  const isFree = /no cover|free/i.test(price);

  let ticketSection = `<p style="text-align:center; opacity:0.65; margin-top:10px;"><em>Tickets TBA</em></p>`;
  if (cleanLink) {
    ticketSection = `
      <div class="ticket-btn-wrap">
        <a href="${escapeHtml(cleanLink)}" target="_blank" rel="noopener noreferrer" class="buy-ticket-btn">Buy Tickets</a>
      </div>
    `;
  } else if (isFree) {
    ticketSection = `<p style="text-align:center; opacity:0.85; margin-top:10px;"><strong>Free Show!</strong></p>`;
  }

  modalContent.innerHTML = `
    <h2>${escapeHtml(date)}</h2>
    <h3>${escapeHtml(venue)}</h3>
    <p>${escapeHtml(location)}</p>
    <hr>
    <p><strong>Time:</strong> ${escapeHtml(time)}</p>
    <p><strong>Age:</strong> ${escapeHtml(age)}</p>
    <p><strong>Price:</strong> ${escapeHtml(price)}</p>
    ${ticketSection}
  `;

  ticketModal.style.display = "flex";
}

function closeModal() {
  if (ticketModal) ticketModal.style.display = "none";
}

ticketModal?.addEventListener("click", (e) => {
  if (e.target === ticketModal) closeModal();
});

// ============================
// MEMBER MODAL (ABOUT PAGE)
// ============================
const memberData = {
  dylan: "<h3>Coming soon.....</h3><p></p>",
  alex: "<h3>Coming soon.....</h3><p></p>",
  gary: "<h3>Coming soon.....</h3><p></p>",
  andrew: "<h3>Coming soon.....</h3><p></p>",
  josh: "<h3>Coming soon.....</h3><p></p>",
  chris: "<h3>Coming soon.....</h3><p></p>"
};

function openMemberModal(member) {
  const modal = document.getElementById("memberModal");
  const text = document.getElementById("member-modal-text");
  if (!modal || !text) return;

  text.innerHTML = memberData[member] || "";
  modal.style.display = "flex";
}

function closeMemberModal() {
  const modal = document.getElementById("memberModal");
  if (modal) modal.style.display = "none";
}

// ============================
// STICKY SIGNUP POPUP
// ============================
const backdrop = document.getElementById("bd-toast");
const closeBtn = backdrop?.querySelector(".bd-close");

function openSignupModal() {
  if (!backdrop) return;
  backdrop.hidden = false;
}

function closeSignupModal() {
  if (!backdrop) return;
  backdrop.hidden = true;
}

backdrop?.addEventListener("click", (e) => {
  if (e.target === backdrop) closeSignupModal();
});

closeBtn?.addEventListener("click", closeSignupModal);

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;

  if (backdrop && !backdrop.hidden) {
    closeSignupModal();
  }

  if (ticketModal && ticketModal.style.display === "flex") {
    closeModal();
  }

  const memberModal = document.getElementById("memberModal");
  if (memberModal && memberModal.style.display === "flex") {
    closeMemberModal();
  }
});