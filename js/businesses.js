// noguet

(function () {
  const businesses = [
    // HEALTH 
    {
      id: "health-1",
      name: "Smile Xperts Dental Clinic",
      category: "health",
      barangay: "Novaliches Proper",
      image: "images/businesses/smilexperts.jpg",
      info: "Smile Xperts Dental Clinic provides comprehensive dental care services, including general dentistry, cosmetic dentistry, orthodontics, and oral surgery. Our team of experienced dentists is dedicated to ensuring your oral health and creating beautiful smiles. We offer personalized treatment plans and use the latest technology to provide high-quality care. Business Hours: Open Daily, 9:00 AM – 6:00 PM",
      address: "962 Quirino Hwy, Novaliches Proper, Quezon City, 1123 Metro Manila",
      contact: "0995 921 9133",
      website: "",
      facebook: "https://web.facebook.com/SmileXperts2021/",
    },
    {
      id: "health-2",
      name: "Novaliches General Hospital",
      category: "health",
      barangay: "Quirino Highway",
      image: "images/businesses/novagen.jpg",
      info: "Novaliches General Hospital is a leading healthcare facility providing comprehensive medical services, including emergency care, inpatient and outpatient services, surgical procedures, and specialized treatments. Our team of skilled healthcare professionals is committed to delivering high-quality care and ensuring the well-being of our patients. Business Hours: Open Daily, 24/7",
      address: "793 Quirino Hwy, Novaliches, Quezon City, Metro Manila",
      contact: "(02) 8426 8888",
      website: "https://novagen.com.ph",
      facebook: "https://www.facebook.com/novagen.ph/",
    },
    {
      id: "health-3",
      name: "Sure Bite Animal Bite Center",
      category: "health",
      barangay: "Nagkaisang Nayon",
      image: "images/businesses/surebite.jpg",
      info: "Sure Bite Animal Bite Center provides specialized care for animal bites and related emergencies. We are committed to ensuring the safety and well-being of our patients and their pets. Business Hours: Open Daily, 24/7",
      address: "105 General Luis, Nagkaisang Nayon, Novaliches, Quezon City, 1125 Metro Manila",
      contact: "0968 411 3415",
      website: "",
      facebook: "",
    },
    {
      id: "health-4",
      name: "Esca Optical Clinic",
      category: "health",
      barangay: "Nagkaisang Nayon",
      image: "images/businesses/esca.jpg",
      info: "Esca Optical Clinic offers comprehensive eye care services, including vision testing, prescription eyeglasses, and contact lenses. Our experienced optometrists are dedicated to providing high-quality care and ensuring your visual health. Business Hours: Open Daily, 9:00 AM – 6:00 PM",
      address: "Nova plaza mall, Quezon City, 1117 Metro Manila",
      contact: "0917 508 0777",
      website: "",
      facebook: "https://web.facebook.com/escashopph",
    },

    // FOOD 
    {
      id: "food-1",
      name: "Jollibee Novaliches",
      category: "food",
      barangay: "General Luis",
      image: "images/businesses/jollibee.jpg",
      info: "Jollibee Novaliches is a popular fast-food restaurant offering a wide range of delicious meals, including burgers, fried chicken, spaghetti, and desserts. We are committed to providing a fun and enjoyable dining experience for families and friends. Business Hours: Open Daily, 24/7",
      address: "Upper G/F, Metroplaza Mall, 132D General Luis, Novaliches Proper, Quezon City, 1123 Metro Manila",
      contact: "(02) 8983 0996",
      website: "https://jollibee.com.ph",
      facebook: "https://web.facebook.com/profile.php?id=100090123993465",
    },
    {
      id: "food-2",
      name: "Janet's Pares House",
      category: "food",
      barangay: "General Luis",
      image: "images/businesses/janets.jpg",
      info: "Janet's Pares House is a local eatery specializing in traditional Filipino dishes, including pares, tapsilog, and other comfort foods. We are dedicated to providing delicious meals made with fresh ingredients and authentic flavors. Business Hours: Open Daily, 6:00 AM – 9:00 PM",
      address: "P2CQ+P4M, 267 General Luis, Novaliches Proper, Quezon City, 1123 Metro Manila",
      contact: "(02) 8937 3712",
      website: "",
      facebook: "https://web.facebook.com/jphofficialpage",
    },
    {
      id: "food-3",
      name: "Baga Burger",
      category: "food",
      barangay: "Quirino Highway",
      image: "images/businesses/baga.jpg",
      info: "Baga Burger is a local fast-food chain offering a variety of delicious burgers, fries, and beverages. We are committed to providing quality food at affordable prices. Business Hours: Open Daily, 24/7.",
      address: "P2FR+6MC, Quirino Hwy, Novaliches, Quezon City, 1117 Metro Manila",
      contact: "0977 362 2613",
      website: "",
      facebook: "https://web.facebook.com/BagaBurgerFranchise",
    },
    {
      id: "food-4",
      name: "D'Cave Flavours",
      category: "food",
      barangay: "Quirino Highway",
      image: "images/businesses/dcave.jpg",
      info: "D'Cave Flavours is a local eatery offering a variety of delicious meals and beverages. We are committed to providing high-quality food in a comfortable environment. Business Hours: Open Daily, 10:00 AM – 10:00 PM",
      address: "774 Quirino Hwy, Novaliches, Quezon City, Metro Manila",
      contact: "0917 272 1355",
      website: "",
      facebook: "",
    },
    {
      id: "food-5",
      name: "Fiore Petalo Flower Shop & Cafe",
      category: "food",
      barangay: "Gulod",
      image: "images/businesses/fiore.jpg",
      info: "Fiore Petalo Flower Shop & Cafe is a charming local establishment offering a delightful selection of fresh flowers, plants, and aromatic coffee. We are dedicated to providing exceptional service and creating a warm, inviting atmosphere for our customers. Business Hours: Open Daily, 8:00 AM – 1:00 AM",
      address: "29 Susana, Gulod, Novaliches, Quezon City, 1117 Metro Manila",
      contact: "0949 736 2872",
      website: "https://fiorepetalo.com",
      facebook: "https://web.facebook.com/fiorepetalo.ph",
    },

    // AUTO 
    {
      id: "auto-1",
      name: "Dado's Auto Repair Shop",
      category: "auto",
      barangay: "Novaliches Proper",
      image: "images/businesses/dado.jpg",
      info: "Dado Auto Repair Shop provides reliable and affordable automotive repair and maintenance services to keep your vehicle in good condition. We are committed to delivering quality service and customer satisfaction. Visit us for your vehicle repair needs! Business Hours: Open Daily, 6:00 AM – 8:00 PM",
      address: "P29P+33P, Novaliches Proper, Quezon City, Metro Manila",
      contact: "0928 656 7946",
      website: "",
      facebook: "",
    },
    {
      id: "auto-2",
      name: "Dom's Auto Shop",
      category: "auto",
      barangay: "Old Sauyo Road",
      image: "images/businesses/dom.jpg",
      info: "Dom's Auto Shop offers reliable and quality automotive repair and maintenance services to keep your vehicle in its best condition. We provide free vehicle check-ups and free repair estimates to help you understand your car's needs before proceeding with any service. We are open daily from 6:00 AM to 5:00 PM, and every Sunday from 6:00 AM to 12:00 PM. Your vehicle's care and customer satisfaction are our priority!",
      address: "Near Old Sauyo Rd, Novaliches, Quezon City, 1116 Metro Manila",
      contact: "0977 685 3551",
      website: "",
      facebook: "",
    },
    {
      id: "auto-3",
      name: "Brylle & Brent Auto Parts Center",
      category: "auto",
      barangay: "Quirino Highway",
      image: "images/businesses/brylle.jpg",
      info: "Brylle & Brent Auto Parts Center is a trusted destination for all your automotive parts needs. We offer a wide range of high-quality parts and accessories for various vehicle makes and models. Our knowledgeable staff is ready to assist you with any questions or concerns you may have. Business Hours: Open Daily, 8:00 AM – 6:00 PM",
      address: "526 Quirino Hwy, Novaliches, Quezon City, 1116 Metro Manila",
      contact: "(02) 8288 1871",
      website: "",
      facebook: "https://web.facebook.com/brylle1108",
    },

    // HOME 
    {
      id: "home-1",
      name: "Nova Apartment Residences",
      category: "home",
      barangay: "Lapuz",
      image: "images/businesses/novapart.jpg",
      info: "Nova Apartment Residences offers modern and comfortable living spaces in the heart of Novaliches. Our apartments are designed to provide a cozy and convenient lifestyle for residents. Enjoy amenities such as a fitness center, swimming pool, and 24/7 security. We are committed to providing a safe and welcoming environment for all our residents. Business Hours: Open Daily, 9:00 AM – 6:00 PM",
      address: "P25G+2FF, Lapuz, Novaliches, Quezon City, Metro Manila",
      contact: "0917 961 3288",
      website: "",
      facebook: "",
    },
    {
      id: "home-2",
      name: "TLG Home Care Services",
      category: "home",
      barangay: "Burbank",
      image: "images/businesses/tlg.jpg",
      info: "TLG Home Care Services provides comprehensive home care solutions to meet the needs of our clients. Our team of professionals is dedicated to delivering high-quality care in a safe and comfortable environment. Business Hours: Open Daily, 9:00 AM – 5:00 PM",
      address: "39 Burbank, Novaliches, Quezon City, Metro Manila",
      contact: "0935 737 7246",
      website: "",
      facebook: "https://web.facebook.com/TLGHomeCare",
    },
    {
      id: "home-3",
      name: "Zero-Heat System Services",
      category: "home",
      barangay: "Bagbag",
      image: "images/businesses/zero.png",
      info: "Zero-Heat System Services offers innovative heating and cooling solutions for residential and commercial properties. Our expert technicians ensure efficient and reliable performance. Business Hours: Open Daily, 9:00 AM – 5:00 PM",
      address: "Kingspoint Subdivision, 27 Lot 1 Block 7, King Constantine corner King Christopher, Bagbag, Novaliches, Quezon City, 1116 Metro Manila",
      contact: "0947 301 5647",
      website: "",
      facebook: "https://web.facebook.com/ZeroHeatSystemsPH",
    },
    {
      id: "home-4",
      name: "Wyse Appliances Trading - Novaliches",
      category: "home",
      barangay: "Novaliches Proper",
      image: "images/businesses/wyse.jpg",
      info: "Wyse Appliances Trading - Novaliches offers a wide range of quality appliances for your home. Our team of experts provides reliable service and support. Business Hours: Open Daily, 9:00 AM – 6:00 PM",
      address: "Nova Proper, 31 Susano Rd, Novaliches Proper, Quezon City, 1123 Metro Manila",
      contact: "0917 650 7999",
      website: "",
      facebook: "https://web.facebook.com/wysenovaliches?_rdc=1&_rdr#",
    },

    // OTHER
    {
      id: "other-1",
      name: "Astrotel Hotel",
      category: "other",
      barangay: "General Luis",
      image: "images/businesses/astrotel.jpeg",
      info: "Astrotel Hotel offers comfortable and convenient accommodation in the heart of Novaliches. Enjoy modern amenities and excellent service to make your stay memorable. Business Hours: Open Daily, 24/7.",
      address: "Karen, 233 General Luis, Novaliches Proper, Quezon City, 1123 Metro Manila",
      contact: "0998 510 1000",
      website: "https://astrotel.ph",
      facebook: "https://web.facebook.com/astrotelph",
    },
    {
      id: "other-2",
      name: "Sogo Hotel Novaliches",
      category: "other",
      barangay: "Novaliches Proper",
      image: "images/businesses/sogo.png",
      info: "Sogo Hotel Novaliches provides a comfortable and convenient stay for guests. Enjoy modern amenities and excellent service to make your visit memorable. Business Hours: Open Daily, 24/7",
      address: "P2CQ+QWH, 979 Quirino Hwy, Novaliches Proper, Quezon City, 1123 Metro Manila",
      contact: "0921 965 8363",
      website: "https://hotelsogo.com",
      facebook: "https://www.facebook.com/HotelSogoOfficialPage/",
    },
    {
      id: "other-3",
      name: "Nova Plaza Mall",
      category: "other",
      barangay: "Novaliches Proper",
      image: "images/businesses/plaza.jpg",
      info: "Nova Plaza Mall is a modern shopping destination offering a wide range of retail stores, dining options, and entertainment facilities. Business Hours: Open Daily, 10:00 AM – 10:00 PM",
      address: "Quirino Hwy, Novaliches Proper, Quezon City, 1123 Metro Manila",
      contact: "(02) 8936 1326",
      website: "",
      facebook: "https://web.facebook.com/novaplazamall",
    },
    {
      id: "other-4",
      name: "Timezone Fairview Terraces",
      category: "other",
      barangay: "Fairview",
      image: "images/businesses/timezone.jpg",
      info: "Timezone Fairview Terraces offers a unique arcade experience with the latest gaming technology. Business Hours: Open Daily, 11:00 AM – 10:00 PM",
      address: "Ayala Fairview Terraces Novaliches, Ayala Fairview Terraces Quirino Highway, Corner Maligaya St, Novaliches, Quezon City, 1118 Metro Manila",
      contact: "(02)79508096",
      website: "https://www.timezonegames.com",
      facebook: "",
    },
    {
      id: "other-5",
      name: "Jhaymar’s Treehouse and Events Place",
      category: "other",
      barangay: "Novaliches Proper",
      image: "images/businesses/jhay.jpg",
      info: "Jhaymar’s Treehouse and Events Place is a unique venue for hosting events and gatherings. Business Hours: Open Daily, 10:00 AM – 10:00 PM",
      address: "29 Gloria, Novaliches, Quezon City, Metro Manila",
      contact: "0949 574 1567",
      website: "",
      facebook: "https://web.facebook.com/jhaymarstreehouse",
    },
    {
      id: "other-6",
      name: "Aquaboy's Resort",
      category: "other",
      barangay: "Kaligayahan",
      image: "images/businesses/aqua.jpg",
      info: "Aquaboy's Resort is a tropical paradise offering a wide range of water activities and relaxation amenities. Business Hours: Open Daily, 9:00 AM – 6:00 PM",
      address: "Zabarte Subdivision, 10 Oriole, Novaliches, Quezon City, 1105 Metro Manila",
      contact: "0917 839 0000",
      website: "",
      facebook: "https://web.facebook.com/AquaboyResort?_rdc=1&_rdr#",
    },
    {
      id: "other-7",
      name: "Kai Studios Novaliches",
      category: "other",
      barangay: "General Luis",
      image: "images/businesses/kai.jpg",
      info: "Kai Studios Novaliches is a creative space offering photography, videography, and multimedia services. Business Hours: Open Daily, 9:00 AM – 6:00 PM",
      address: "245 General Luis, Quezon City, 1123 Metro Manila",
      contact: "0927 548 1285",
      website: "",
      facebook: "https://web.facebook.com/kaistudiosph",
    },
  ];

  const list = document.getElementById("business-list");
  const search = document.getElementById("business-search");
  const filters = document.getElementById("business-filters");
  if (!list || !search || !filters) return;

  let activeCategory = "all";
  let sortByName = false;

  search.setAttribute("aria-label", "Search a business by name");

  const empty = document.createElement("p");
  empty.id = "business-empty";
  empty.setAttribute("role", "status");
  list.before(empty);

  const sortButton = document.createElement("button");
  sortButton.type = "button";
  sortButton.id = "business-sort";
  sortButton.textContent = "Sort A–Z";
  sortButton.setAttribute("aria-pressed", "false");
  empty.before(sortButton);

  function makeElement(tag, className, text) {
    const element = document.createElement(tag);
    element.className = className;
    if (text) element.textContent = text;
    return element;
  }

  function makePictureBox() {
    return makeElement("span", "business-pic business-pic-empty", "Picture");
  }

  function makeCard(item) {
    const card = makeElement("button", "card business-card");
    card.type = "button";

    let picture;
    if (item.image) {
      picture = makeElement("img", "business-pic");
      picture.src = item.image;
      picture.alt = item.name;
      picture.loading = "lazy";
      picture.addEventListener("error", () => picture.replaceWith(makePictureBox()));
    } else {
      picture = makePictureBox();
    }

    const body = makeElement("span", "business-body");
    body.append(
      makeElement("span", "business-tag", item.category),
      makeElement("span", "business-name", item.name),
      makeElement("span", "business-barangay", item.barangay),
      makeElement("span", "btn business-more", "View details")
    );

    const media = makeElement("span", "business-media");
    media.append(picture);
    card.append(media, body);
    card.addEventListener("click", () => window.openModal(item));
    return card;
  }

  function render(animate) {
    const query = search.value.trim().toLowerCase();

    const results = businesses.filter((item) => {
      const matchesCategory = activeCategory === "all" || item.category === activeCategory;
      const matchesName = item.name.toLowerCase().includes(query);
      return matchesCategory && matchesName;
    });

    // filter() made a copy, so sorting doesn't change the original order
    if (sortByName) results.sort((a, b) => a.name.localeCompare(b.name));

    const cards = results.map(makeCard);
    if (animate) {
      cards.forEach((card, index) => {
        card.classList.add("card-enter");
        card.style.animationDelay = Math.min(index, 8) * 45 + "ms";
      });
    }
    // keeps the page from getting too short and jumping up when there are fewer cards
    const space = window.innerHeight - list.getBoundingClientRect().top;
    list.style.minHeight = Math.max(0, space) + "px";

    list.replaceChildren(...cards);
    empty.textContent = results.length ? "" : "No business found.";
  }

  search.addEventListener("input", () => render(false)); // no flicker while typing

  filters.addEventListener("click", (event) => {
    const chip = event.target.closest(".chip");
    if (!chip) return;

    activeCategory = chip.dataset.category;
    filters.querySelectorAll(".chip").forEach((button) => {
      button.classList.toggle("active", button === chip);
      button.setAttribute("aria-pressed", button === chip);
    });
    render(true);
  });

  filters.querySelectorAll(".chip").forEach((button) => {
    button.setAttribute("aria-pressed", button.classList.contains("active"));
  });

  sortButton.addEventListener("click", () => {
    sortByName = !sortByName;
    sortButton.setAttribute("aria-pressed", sortByName);
    render(true);
  });

  render(true);
  list.style.minHeight = ""; 
})();