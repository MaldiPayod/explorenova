// garcia

(function () {
  const landmarks = [
    {
      id: "our-lady-of-mercy",
      name: "National Shrine and Parish of Our Lady of Mercy",
      category: "religious",
      barangay: "Santa Monica",
      image: "images/landmarks/our-lady-of-mercy.jpg",
      teaser:
        "The oldest parish in the Diocese of Novaliches, founded in 1856 and now a national shrine.",
      info: "Founded on September 24, 1856 by Augustinian missionaries, this is the oldest parish in the Diocese of Novaliches, and the history of Novaliches is closely linked to it. It was elevated to a diocesan shrine in 2008 and declared a national shrine in 2024. Three images of Nuestra Señora de la Merced (Our Lady of Mercy) are venerated here, and its annual feast day is on September 24.",
      address: "1102 Quirino Highway, Novaliches, Quezon City",
      contact: "8939-2811",
      video: "",
    },
    {
      id: "qc-public-library-novaliches",
      name: "Quezon City Public Library – Novaliches Branch",
      category: "education",
      barangay: "Novaliches Proper",
      image: "images/landmarks/qc-library-novaliches.jpg",
      teaser:
        "A branch of the city's public library inside SB Plaza, open to students and residents.",
      info: "The Novaliches branch of the Quezon City Public Library was established on June 10, 2008 and serves District V. It gives residents free access to books and reading space near the Novaliches town center. Opening hours are Monday to Friday, 8:00 AM to 5:00 PM.",
      address: "Vargas Hall, SB Plaza, Quirino Highway, Quezon City",
      contact: "8922-4060 / 8927-9834",
      video: "",
    },
    {
      id: "buenamar-plaza",
      name: "Buenamar Plaza",
      category: "park",
      barangay: "Novaliches Proper",
      image: "images/landmarks/buenamar-plaza.jpg",
      teaser:
        "A city-built split-level plaza at Quirino Highway and Buenamar Drive in Novaliches Proper.",
      info: "Buenamar Plaza is a Quezon City government project in Barangay Novaliches Proper. It is a split-level park with a multi-purpose area, an elevated park and a plaza. During the mayor's inspection on August 2, 2025 it was about 70% complete, with completion expected in November 2025.",
      address: "Quirino Highway corner Buenamar Drive, Quezon City",
      contact: "",
      video: "",
    },
    {
      id: "novaliches-proper-barangay-hall",
      name: "Novaliches Proper Barangay Hall",
      category: "government",
      barangay: "Novaliches Proper",
      image: "images/landmarks/novaliches-proper-hall.jpg",
      teaser:
        "The three-storey barangay hall in the old Novaliches town center, with a Jose Rizal monument in front.",
      info: "The barangay hall of Novaliches Proper stands in the old Novaliches poblacion (town plaza). In front of it is a monument of Dr. Jose Rizal, which was erected in 1901. Residents go here for barangay services and certificates.",
      address: "Buenamar Avenue, Quezon City",
      contact: "",
      video: "",
    },
    {
      id: "novaliches-district-center",
      name: "Novaliches District Center",
      category: "government",
      barangay: "Santa Monica",
      image: "images/landmarks/novaliches-district-center.jpg",
      teaser:
        "A Quezon City government center in Novaliches where district offices and public programs are held.",
      info: "The Novaliches District Center is a Quezon City government building for the Novaliches area. It is used for public programs, such as assistance distributions for local residents.",
      address: "Jordan Plains Subdivision, Novaliches, Quezon City",
      contact: "",
      video: "",
    },
    {
      id: "quezon-city-university",
      name: "Quezon City University – Main Campus",
      category: "education",
      barangay: "San Bartolome",
      image: "images/landmarks/qcu-main.jpg",
      teaser:
        "The main campus of Quezon City University, along Quirino Highway in San Bartolome.",
      info: "Quezon City University (QCU) is the city government's own university. Its main campus is in Barangay San Bartolome, Novaliches, along Quirino Highway.",
      address: "Quirino Highway, Novaliches, Quezon City",
      contact: "",
      video: "",
    },
  ];

  const landmarksGrid = document.getElementById("landmarks-grid");
  let activeBarangay = "all";

  function makeEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function createLandmarkCard(item) {
    const card = makeEl("article", "card landmark-card");
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", "View details about " + item.name);

    const imgWrap = makeEl("div", "landmark-img");
    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.name;
    img.loading = "lazy";
    // picture missing? show a clean placeholder instead of a broken icon
    img.addEventListener("error", () => {
      img.remove();
      imgWrap.classList.add("no-image");
      imgWrap.append(makeEl("span", "", "Photo coming soon"));
    });
    imgWrap.append(img);

    const body = makeEl("div", "landmark-body");
    body.append(
      makeEl("span", "landmark-tag", item.barangay),
      makeEl("h3", "landmark-name", item.name),
      makeEl("p", "landmark-teaser", item.teaser),
      makeEl("span", "landmark-more", "View details →"),
    );

    card.append(imgWrap, body);

    const open = () => {
      if (typeof window.openModal === "function") window.openModal(item);
    };
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
    return card;
  }

  function renderLandmarks() {
    landmarksGrid.innerHTML = "";
    const list = landmarks.filter(
      (l) => activeBarangay === "all" || l.barangay === activeBarangay,
    );
    list.forEach((l) => landmarksGrid.append(createLandmarkCard(l)));
  }

  function renderLandmarkFilters() {
    const bar = makeEl("div", "landmark-filters");
    bar.setAttribute("role", "group");
    bar.setAttribute("aria-label", "Filter landmarks by barangay");

    const names = ["all", ...new Set(landmarks.map((l) => l.barangay))];
    names.forEach((name) => {
      const chip = makeEl(
        "button",
        "landmark-chip",
        name === "all" ? "All" : name,
      );
      chip.type = "button";
      if (name === activeBarangay) chip.classList.add("active");
      chip.addEventListener("click", () => {
        activeBarangay = name;
        bar
          .querySelectorAll(".landmark-chip")
          .forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        renderLandmarks();
      });
      bar.append(chip);
    });
    landmarksGrid.before(bar);
  }

  if (landmarksGrid) {
    renderLandmarkFilters();
    renderLandmarks();
  }
})();
