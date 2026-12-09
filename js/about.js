// bandola
const barangays = [
  { id: "san-bartolome", name: "San Bartolome", population: 51472 },
  { id: "gulod", name: "Gulod", population: 63651 },
  { id: "santa-monica", name: "Santa Monica", population: 52203 },
  { id: "novaliches-proper", name: "Novaliches Proper", population: 16096 },
];

// population on each brgy card
barangays.forEach((b) => {
  const popEl = document.getElementById(`pop-${b.id}`);
  if (popEl) {
    popEl.innerHTML = `Population (2024): <span>${b.population.toLocaleString()}</span>`;
  }
});

// computation for population
const statsContainer = document.getElementById("brgy-stats");
if (statsContainer) {
  const totalPop = barangays.reduce((sum, b) => sum + b.population, 0);
  statsContainer.innerHTML = `
    <p style="font-size: var(--text-sm); color: var(--color-muted); margin-inline: auto;">
      Combined Population (San Bartolome, Gulod, Santa Monica &amp; Novaliches Proper)
    </p>
    <h3 style="font-size: var(--text-xl); color: var(--color-primary); margin-block: 0.25rem;">
      ${totalPop.toLocaleString()} Residents
    </h3>
    <small style="color: var(--color-muted);">
      Source: Philippine Statistics Authority (2024 Census of Population)
    </small>
  `;
}

// YT vid
function loadVideo() {
  const videoBox = document.getElementById("intro-video");
  if (!videoBox) return;
  videoBox.innerHTML = `
    <iframe 
      src="https://www.youtube.com/embed/CL4-GEwyDPM?autoplay=1" 
      title="Novaliches Feature Video"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
      allowfullscreen>
    </iframe>
    <p style="font-size: var(--text-sm); color: var(--color-muted); margin-top: 0.5rem;">
      Video credit: Featured YouTube Creator (Novaliches, Quezon City)
    </p>
  `;
}
