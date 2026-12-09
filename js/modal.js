// noguet

(function () {
  const modal = document.getElementById("info-modal");
  if (!modal) return;

  const box = modal.querySelector(".modal-box");
  const backButton = document.getElementById("modal-back");
  const title = document.getElementById("modal-title");
  const image = document.getElementById("modal-image");
  const info = document.getElementById("modal-info");
  const place = document.getElementById("modal-location");
  const contact = document.getElementById("modal-contact");

  backButton.type = "button";
  modal.setAttribute("aria-labelledby", "modal-title");

  const pictureBox = document.createElement("div");
  pictureBox.className = "modal-picture-box";
  pictureBox.textContent = "Picture";
  image.after(pictureBox);

  const credit = document.createElement("p");
  credit.className = "modal-credit";
  pictureBox.after(credit);

  let lastFocused = null;

  image.addEventListener("error", () => showImage(false));

  function showImage(hasImage) {
    image.hidden = !hasImage;
    pictureBox.hidden = hasImage;
    if (!hasImage) credit.hidden = true; 
  }

  function fillBlock(element, label, text) {
    element.replaceChildren();
    element.hidden = !text;
    if (!text) return;

    const heading = document.createElement("strong");
    heading.textContent = label;
    const content = document.createElement("p");
    content.textContent = text;
    element.append(heading, content);
  }

  function makeLink(text, url, className) {
    const link = document.createElement("a");
    link.className = className || "modal-link";
    link.textContent = text;
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return link;
  }

  function creditLabel(url) {
    try {
      const host = new URL(url).hostname.replace(/^www\./, "");
      if (host.includes("googleusercontent") || host.includes("google.")) return "Google Maps";
      if (host.includes("facebook.") || host.includes("fbcdn")) return "Facebook";
      return host;
    } catch (error) {
      return "source";
    }
  }

  function fillCredit(item) {
    credit.replaceChildren();
    credit.hidden = !(item.image && item.imageCredit);
    if (credit.hidden) return;
    credit.append("Photo: ", makeLink(creditLabel(item.imageCredit) + " \u2197", item.imageCredit, "modal-credit-link"));
  }

  function fillLocation(item) {
    fillBlock(
      place,
      "Location",
      [item.address, item.barangay].filter(Boolean).join(", "),
    );
    if (!item.map) return;

    if (!place.childElementCount) {
      const heading = document.createElement("strong");
      heading.textContent = "Location";
      place.append(heading);
      place.hidden = false;
    }

    const links = document.createElement("div");
    links.className = "modal-links";
    links.append(makeLink("Open in Google Maps \u2197", item.map));
    place.append(links);
  }

  function fillContact(item) {
    fillBlock(contact, "Contact", item.contact);
    if (!item.website && !item.facebook) return;

    if (!item.contact) {
      const heading = document.createElement("strong");
      heading.textContent = "Contact";
      contact.append(heading);
      contact.hidden = false;
    }

    const links = document.createElement("div");
    links.className = "modal-links";
    if (item.website) links.append(makeLink("Website \u2197", item.website));
    if (item.facebook) links.append(makeLink("Facebook \u2197", item.facebook));
    contact.append(links);
  }

  function openModal(item) {
    lastFocused = document.activeElement;

    title.textContent = item.name || "";

    showImage(Boolean(item.image));
    if (item.image) {
      image.src = item.image;
      image.alt = item.name || "";
    } else {
      image.removeAttribute("src");
      image.alt = "";
    }

    fillCredit(item);
    fillBlock(info, "About", item.info);
    fillLocation(item);
    fillContact(item);

    modal.classList.remove("hidden");
    if (!document.body.classList.contains("modal-open")) {
      const scrollbar =
        window.innerWidth - document.documentElement.clientWidth;
      document.body.style.paddingRight = scrollbar + "px";
    }
    document.body.classList.add("modal-open");
    box.scrollTop = 0;
    backButton.focus();
  }

  function closeModal() {
    modal.classList.add("hidden");
    document.body.classList.remove("modal-open");
    document.body.style.paddingRight = "";
    if (lastFocused && document.contains(lastFocused))
      lastFocused.focus({ preventScroll: true });
  }

  backButton.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (modal.classList.contains("hidden")) return;

    if (event.key === "Escape") closeModal();

    if (event.key === "Tab") {
      const items = [...box.querySelectorAll("button, a[href]")];
      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  // so other files (businesses.js, landmarks.js) can use it
  window.openModal = openModal;
  window.closeModal = closeModal;
})();
