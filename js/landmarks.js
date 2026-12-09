// garcia

(function () {
  const landmarks = [
    {
      id: "our-lady-of-mercy",
      photoSource: "https://share.google/5b69GnUIVOUp1G0Wc",
      mapUrl: "https://maps.app.goo.gl/gj4zhTmHPfiyqT418",
      name: "National Shrine and Parish of Our Lady of Mercy",
      category: "religious",
      barangay: "Santa Monica",
      image: "images/landmarks/our-lady-of-mercy.jpg",
      teaser:
        "The oldest parish in the Diocese of Novaliches, founded in 1856 and now a national shrine.",
      info: "Founded on September 24, 1856 by Augustinian missionaries from Spain, this is the oldest parish in the Diocese of Novaliches, and the history of Novaliches is closely linked to it. The church was burned during the 1896 Philippine Revolution and the parish was restored in 1928. It became a diocesan shrine in 2008, and its image of Nuestra Señora de la Merced (Our Lady of Mercy) was canonically crowned on September 24, 2021. The Catholic Bishops' Conference of the Philippines designated it a national shrine in July 2024, and the formal declaration was made on September 15, 2024. Its annual feast day is September 24.",
      address: "1102 Quirino Highway, Novaliches, Quezon City",
      contact: "8939-2811",
      video: "",
    },
    {
      id: "qc-public-library-novaliches",
      photoSource: "https://share.google/61RLHAleUrDbtv0ZI",
      mapUrl: "https://maps.app.goo.gl/eF6Efcn27VPdmX6o9",
      name: "Quezon City Public Library – Novaliches Branch",
      category: "education",
      barangay: "Novaliches Proper",
      image: "images/landmarks/qc-ibrary-nova.jpg",
      teaser:
        "The Novaliches branch of the Quezon City Public Library, now housed in Vargas Hall at SB Plaza.",
      info: "The Quezon City Public Library's Novaliches branch (District V) was established on June 10, 2008 under Mayor Sonny Belmonte. Its original three-storey building was the biggest branch library of the QCPL and had a mini-museum and a Booktanical Garden, but it was demolished in 2021 to make way for a twin tower. The branch is now on the 3rd or 4th floor of Vargas Hall, SB Plaza. Activities include storytelling, book fairs, film showings, puppet shows, reading and digital literacy tutorials, library tours and arts and crafts. It is open Monday to Friday, 8:00 AM to 5:00 PM.",
      address: "Vargas Hall, SB Plaza, Quirino Highway, Quezon City",
      contact: "8922-4060 / 8927-9834",
      video: "",
    },
    {
      id: "nova-plaza",
      photoSource: "https://share.google/mDjtt8pCgUezRrpIV",
      mapUrl: "https://maps.app.goo.gl/tXhc5ccb3qb1QgH17",
      name: "Nova Plaza",
      category: "park",
      barangay: "Novaliches Proper",
      image: "images/landmarks/nova-plaza.jpg",
      teaser:
        "A split-level city park along Quirino Highway and Buenamar Drive, built on a former cemented plaza.",
      info: "Nova Plaza is a Quezon City government project in Barangay Novaliches Proper (the city government's opening announcement calls it Nova Park). It turned a once-cemented plaza into a split-level park with a multi-purpose area, an elevated walk, lawns, a historical monument, sculptural relief walls, bike racks, accessible ramps and permeable ground covers. The relief walls recognize Novaliches' part in the Katipunan uprising, and the park is meant to be part of a city-wide heritage trail. It opened to the public in November 2025.",
      address: "Quirino Highway corner Buenamar Drive, Quezon City",
      contact: "",
      video: "",
    },
    {
      id: "novaliches-proper-barangay-hall",
      photoSource: "https://share.google/3DgSu1TcNLidcg7I4",
      mapUrl: "https://maps.app.goo.gl/m234fMi5xhYZw4Ur8",
      name: "Novaliches Proper Barangay Hall",
      category: "government",
      barangay: "Novaliches Proper",
      image: "images/landmarks/novaliches-proper-hall.jpg",
      teaser:
        "The three-storey barangay hall in the old Novaliches poblacion, with a Jose Rizal monument in front.",
      info: "The three-storey barangay hall of Novaliches Proper stands in the old poblacion (town plaza) of the former town of Novaliches. A monument of Dr. Jose Rizal, erected in 1901, sits in front of it, and about 50 meters away is a monument of Andres Bonifacio, erected in 1999 near the Quezon City Public Library's Novaliches branch. The two statues face different directions, which has been described as making the two heroes look like they are walking away from each other.",
      address: "Buenamar Street, Buenamar Subdivision, Novaliches Proper, Quezon City",
      contact: "",
      video: "",
    },
    {
      id: "novaliches-district-center",
      photoSource: "https://share.google/l1acOqdxsFyu67C5m",
      mapUrl: "https://maps.app.goo.gl/ZZCyQKZVLa9QMnKb7",
      name: "Novaliches District Center",
      category: "government",
      barangay: "Santa Monica",
      image: "images/landmarks/novaliches-district-center.jpg",
      teaser:
        "A Quezon City government center that brings city services closer to residents of District V.",
      info: "The Novaliches District Center (NDC) is mandated to bring the Quezon City government and its services closer to the residents of District V. It is home to the District 5 Action Office and hosts satellite city services, job recruitment activities and public programs such as food assistance distributions.",
      address: "Jordan Plains Subdivision, Santa Monica, Novaliches, Quezon City",
      contact: "",
      video: "",
    },
    {
      id: "quezon-city-university",
      photoSource: "https://share.google/S7WZElVWRCWCaiKEB",
      mapUrl: "https://maps.app.goo.gl/EPWVRc5m7bDAUkeE9",
      name: "Quezon City University – Main Campus",
      category: "education",
      barangay: "San Bartolome",
      image: "images/landmarks/qcu-main.jpg",
      teaser:
        "The main campus of the city government's university, along Quirino Highway in San Bartolome.",
      info: "Quezon City University (QCU) is a city government-funded university. It began on March 1, 1994 as the Quezon City Polytechnic, offering technical and vocational courses, and was later elevated to university status. The 4-hectare San Bartolome main campus is along Quirino Highway in Novaliches, and the university also has satellite campuses in San Francisco and Batasan Hills.",
      address: "673 Quirino Highway, San Bartolome, Novaliches, Quezon City",
      contact: "8681-9135 / 8806-3470",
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

    // photo source credit, same style as the barangay cards
    const figure = makeEl("figure", "landmark-media");
    const source = makeEl("figcaption", "landmark-source", "Photo source: ");
    const sourceLink = makeEl("a", "", "Google");
    sourceLink.href = item.photoSource;
    sourceLink.target = "_blank";
    sourceLink.rel = "noopener";
    sourceLink.addEventListener("click", (e) => e.stopPropagation());
    source.append(sourceLink);
    figure.append(imgWrap, source);

    const body = makeEl("div", "landmark-body");
    body.append(
      makeEl("span", "landmark-tag", item.barangay),
      makeEl("h3", "landmark-name", item.name),
      makeEl("p", "landmark-teaser", item.teaser),
      makeEl("span", "landmark-more", "View details →"),
    );

    // Google Maps button
    const mapBtn = makeEl("a", "landmark-map-btn", "📍 View on Google Maps");
    mapBtn.href = item.mapUrl;
    mapBtn.target = "_blank";
    mapBtn.rel = "noopener noreferrer";
    mapBtn.setAttribute("aria-label", "Open " + item.name + " in Google Maps");
    mapBtn.addEventListener("click", (e) => e.stopPropagation());
    mapBtn.addEventListener("keydown", (e) => e.stopPropagation());
    body.append(mapBtn);

    card.append(figure, body);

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
