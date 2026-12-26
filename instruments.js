
const instruments = [
  { id: 'guitar1', category: 'Electric Guitar', name: 'Harley Benton Fusion III', img: 'guitar1.jpg' },
  { id: 'guitar2', category: 'Acoustic Guitar', name: "D'Angelico Premier Fulton LS Acoustic-Electric Guitar", img: 'guitar2.jpg' },
  { id: 'bassguitar', category: 'Bass Guitar', name: 'Squier Jaguar Vintage', img: 'bassguitar.webp' },
  { id: 'guitaramp', category: 'Amplifier', name: 'Hughes & Kettner Triplex 50W', img: 'Guitaramp.jpg' },
  { id: 'keyboard', category: 'Keyboard', name: 'Thomann DP-26', img: 'keyboard.png' },
  { id: 'drums', category: 'Drums', name: 'Pearl', img: 'drums.jpg' },
  { id: 'microphones', category: 'Microphone', name: '2 Shure SM58', img: 'microphones.webp' },
];

const buildCardHtml = ({ id, category, name, img }) => `
  <div class="instrument-card" data-id="${id}">
    <a href="${img}"><img src="${img}" alt="${name}" loading="lazy"></a>
    <p><strong>${category.toUpperCase()}:</strong> ${name}</p>
    <div class="details-panel" id="details-${id}" hidden></div>
  </div>
`;

const renderGrid = (list) => {
  const grid = document.getElementById('instrument-grid');
  grid.innerHTML = list.map((item) => buildCardHtml(item)).join('');

  const resultsCount = document.getElementById('results-count');
  resultsCount.textContent = `Showing ${list.length} of ${instruments.length} instruments`;
};
const applyFilters = () => {
  const searchInput = document.getElementById('search-input');
  const query = searchInput.value.trim().toLowerCase();

  const filtered = instruments.filter(({ name, category }) =>
    name.toLowerCase().includes(query) || category.toLowerCase().includes(query)
  );

  renderGrid(filtered);
};


const wireGridEvents = () => {
  const grid = document.getElementById('instrument-grid');

  grid.addEventListener('click', (event) => {
    const detailsBtn = event.target.closest('.details-btn');
    if (detailsBtn) {
      const { id } = detailsBtn.dataset;
      toggleDetails(id);
    }
  });
};

document.addEventListener('DOMContentLoaded', () => {
  renderGrid(instruments);
  wireGridEvents();

  document.getElementById('search-input').addEventListener('input', applyFilters);
});
