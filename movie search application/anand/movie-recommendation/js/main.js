/* Movie Recommendation System - main.js */

// --- DATASET: 20 movies per language (Telugu, Kannada, Hindi, English)
const movies = [
  // --- Telugu (20)
  {id: 'tel1', title: 'Baahubali: The Beginning', language: 'Telugu', genres: ['Action','Drama'], year: 2015, poster: 'assets/posters/baahubali1.jpg', desc: 'Epic action film from SS Rajamouli.'},
  {id: 'tel2', title: 'Baahubali 2: The Conclusion', language: 'Telugu', genres: ['Action','Drama'], year: 2017, poster: 'assets/posters/baahubali2.jpg', desc: 'The epic conclusion.'},
  {id: 'tel3', title: 'Arjun Reddy', language: 'Telugu', genres: ['Drama','Romance'], year: 2017, poster: 'assets/posters/arjun_reddy.jpg', desc: 'Intense romantic drama.'},
  {id: 'tel4', title: 'Ala Vaikunthapurramuloo', language: 'Telugu', genres: ['Comedy','Drama'], year: 2020, poster: 'assets/posters/avaikuntha.jpg', desc: 'Family drama with comedy.'},
  {id: 'tel5', title: 'Mahanati', language: 'Telugu', genres: ['Drama'], year: 2018, poster: 'assets/posters/mahanati.jpg', desc: 'Biopic of actress Savitri.'},
  {id: 'tel6', title: 'Jersey', language: 'Telugu', genres: ['Drama','Sports'], year: 2019, poster: 'assets/posters/jersey.jpg', desc: 'Sports drama about cricket.'},
  {id: 'tel7', title: 'Rangasthalam', language: 'Telugu', genres: ['Drama','Action'], year: 2018, poster: 'assets/posters/rangasthalam.jpg', desc: 'Period action drama.'},
  {id: 'tel8', title: 'C/o Kancharapalem', language: 'Telugu', genres: ['Drama','Romance'], year: 2018, poster: 'assets/posters/cokancha.jpg', desc: 'Anthology of love stories.'},
  {id: 'tel9', title: 'Eega', language: 'Telugu', genres: ['Comedy','Fantasy'], year: 2012, poster: 'assets/posters/eega.jpg', desc: 'Whimsical revenge fantasy.'},
  {id: 'tel10', title: 'Drushyam', language: 'Telugu', genres: ['Thriller','Drama'], year: 2014, poster: 'assets/posters/drushyam.jpg', desc: 'Intense thriller.'},
  {id: 'tel11', title: 'Fidaa', language: 'Telugu', genres: ['Romance','Drama'], year: 2017, poster: 'assets/posters/fidaa.jpg', desc: 'Romantic family drama.'},
  {id: 'tel12', title: 'Sye', language: 'Telugu', genres: ['Action','Sports'], year: 2004, poster: 'assets/posters/sye.jpg', desc: 'College sports action film.'},
  {id: 'tel13', title: 'Pokiri', language: 'Telugu', genres: ['Action','Thriller'], year: 2006, poster: 'assets/posters/pokiri.jpg', desc: 'Mass action entertainer.'},
  {id: 'tel14', title: 'Magadheera', language: 'Telugu', genres: ['Action','Fantasy'], year: 2009, poster: 'assets/posters/magadheera.jpg', desc: 'Reincarnation action-romance.'},
  {id: 'tel15', title: 'Attarintiki Daredi', language: 'Telugu', genres: ['Comedy','Drama'], year: 2013, poster: 'assets/posters/attarintiki.jpg', desc: 'Family comedy-drama.'},
  {id: 'tel16', title: 'Temper', language: 'Telugu', genres: ['Action','Drama'], year: 2015, poster: 'assets/posters/temper.jpg', desc: 'Cop action drama.'},
  {id: 'tel17', title: 'Chi La Sow', language: 'Telugu', genres: ['Romance','Comedy'], year: 2018, poster: 'assets/posters/chilasow.jpg', desc: 'Romantic comedy.'},
  {id: 'tel18', title: 'Malliswari', language: 'Telugu', genres: ['Romance','Comedy'], year: 2004, poster: 'assets/posters/malliswari.jpg', desc: 'Classic rom-com.'},
  {id: 'tel19', title: 'Oopiri', language: 'Telugu', genres: ['Drama','Comedy'], year: 2016, poster: 'assets/posters/oopiri.jpg', desc: 'Adaptation of The Intouchables.'},
  {id: 'tel20', title: 'Sita Ramam', language: 'Telugu', genres: ['Romance','Drama'], year: 2022, poster: 'assets/posters/sitaramam.jpg', desc: 'Period romance drama.'},

  // --- Kannada (20)
  {id: 'kan1', title: 'KGF Chapter 1', language: 'Kannada', genres: ['Action','Drama'], year: 2018, poster: 'assets/posters/kgf1.jpg', desc: 'Rise of a gangster.'},
  {id: 'kan2', title: 'KGF Chapter 2', language: 'Kannada', genres: ['Action','Drama'], year: 2022, poster: 'assets/posters/kgf2.jpg', desc: 'Epic continuation.'},
  {id: 'kan3', title: 'Ugramm', language: 'Kannada', genres: ['Action','Thriller'], year: 2014, poster: 'assets/posters/ugramm.jpg', desc: 'Rugged action drama.'},
  {id: 'kan4', title: 'Lucia', language: 'Kannada', genres: ['Thriller','Drama'], year: 2013, poster: 'assets/posters/lucia.jpg', desc: 'Mind-bending thriller.'},
  {id: 'kan5', title: 'Kantara', language: 'Kannada', genres: ['Drama','Action'], year: 2022, poster: 'assets/posters/kantara.jpg', desc: 'Folk-action drama.'},
  {id: 'kan6', title: 'RangiTaranga', language: 'Kannada', genres: ['Mystery','Thriller'], year: 2015, poster: 'assets/posters/rangitaranga.jpg', desc: 'Rural mystery thriller.'},
  {id: 'kan7', title: 'Bell Bottom', language: 'Kannada', genres: ['Comedy','Thriller'], year: 2019, poster: 'assets/posters/bellbottom_kan.jpg', desc: 'Period spy comedy.'},
  {id: 'kan8', title: 'Manasaare', language: 'Kannada', genres: ['Drama','Romance'], year: 2009, poster: 'assets/posters/manasaare.jpg', desc: 'Emotional drama.'},
  {id: 'kan9', title: 'Om', language: 'Kannada', genres: ['Action','Crime'], year: 1995, poster: 'assets/posters/om.jpg', desc: 'Cult gangster film.'},
  {id: 'kan10', title: 'U Turn', language: 'Kannada', genres: ['Thriller','Mystery'], year: 2016, poster: 'assets/posters/uturn.jpg', desc: 'Supernatural thriller.'},
  {id: 'kan11', title: 'Rakala', language: 'Kannada', genres: ['Drama'], year: 2017, poster: 'assets/posters/rakala.jpg', desc: 'Contemporary drama.'},
  {id: 'kan12', title: 'Sarkari Hi. Pra. Shaale', language: 'Kannada', genres: ['Comedy','Drama'], year: 2018, poster: 'assets/posters/sarkari.jpg', desc: 'School-based drama.'},
  {id: 'kan13', title: 'Gulabi Talkies', language: 'Kannada', genres: ['Drama'], year: 2008, poster: 'assets/posters/gulabi.jpg', desc: 'Slice-of-life drama.'},
  {id: 'kan14', title: 'Rajkumari', language: 'Kannada', genres: ['Romance'], year: 2017, poster: 'assets/posters/rajkumari.jpg', desc: 'Romantic entertainer.'},
  {id: 'kan15', title: 'RYM', language: 'Kannada', genres: ['Drama'], year: 2020, poster: 'assets/posters/rym.jpg', desc: 'Modern drama.'},
  {id: 'kan16', title: 'Kirik Party', language: 'Kannada', genres: ['Comedy','Drama'], year: 2016, poster: 'assets/posters/kirikparty.jpg', desc: 'Campus comedy-drama.'},
  {id: 'kan17', title: 'Bell Bottom (2021)', language: 'Kannada', genres: ['Comedy','Thriller'], year: 2021, poster: 'assets/posters/bellbottom2.jpg', desc: 'Recent spy comedy.'},
  {id: 'kan18', title: 'Operation Diamond Racket', language: 'Kannada', genres: ['Action'], year: 1978, poster: 'assets/posters/opdiamond.jpg', desc: 'Classic action heist.'},
  {id: 'kan19', title: 'Mungaru Male', language: 'Kannada', genres: ['Romance','Drama'], year: 2006, poster: 'assets/posters/mungaru.jpg', desc: 'Blockbuster romantic drama.'},
  {id: 'kan20', title: 'Avane Srimannarayana', language: 'Kannada', genres: ['Action','Comedy'], year: 2019, poster: 'assets/posters/avane.jpg', desc: 'Whimsical action-adventure.'},

  // --- Hindi (20)
  {id: 'hin1', title: '3 Idiots', language: 'Hindi', genres: ['Comedy','Drama'], year: 2009, poster: 'assets/posters/3idiots.jpg', desc: 'Comedy-drama about engineering life.'},
  {id: 'hin2', title: 'Dangal', language: 'Hindi', genres: ['Drama','Sports'], year: 2016, poster: 'assets/posters/dangal.jpg', desc: 'Biopic sports drama.'},
  {id: 'hin3', title: 'Dilwale Dulhania Le Jayenge', language: 'Hindi', genres: ['Romance','Drama'], year: 1995, poster: 'assets/posters/ddlj.jpg', desc: 'Classic romance.'},
  {id: 'hin4', title: 'Gully Boy', language: 'Hindi', genres: ['Drama','Music'], year: 2019, poster: 'assets/posters/gullyboy.jpg', desc: 'Rise of a street rapper.'},
  {id: 'hin5', title: 'Zindagi Na Milegi Dobara', language: 'Hindi', genres: ['Drama','Comedy'], year: 2011, poster: 'assets/posters/znmd.jpg', desc: 'Friendship & travel.'},
  {id: 'hin6', title: 'Kahaani', language: 'Hindi', genres: ['Thriller','Mystery'], year: 2012, poster: 'assets/posters/kahaani.jpg', desc: 'Suspense thriller.'},
  {id: 'hin7', title: 'Andhadhun', language: 'Hindi', genres: ['Thriller','Comedy'], year: 2018, poster: 'assets/posters/andhadhun.jpg', desc: 'Dark comedy thriller.'},
  {id: 'hin8', title: 'Lagaan', language: 'Hindi', genres: ['Drama','Sports'], year: 2001, poster: 'assets/posters/lagaan.jpg', desc: 'Period sports drama.'},
  {id: 'hin9', title: 'Taare Zameen Par', language: 'Hindi', genres: ['Drama','Family'], year: 2007, poster: 'assets/posters/taare.jpg', desc: 'Heartfelt family drama.'},
  {id: 'hin10', title: 'Queen', language: 'Hindi', genres: ['Comedy','Drama'], year: 2013, poster: 'assets/posters/queen.jpg', desc: 'Self-discovery road trip.'},
  {id: 'hin11', title: 'Barfi!', language: 'Hindi', genres: ['Romance','Comedy'], year: 2012, poster: 'assets/posters/barfi.jpg', desc: 'Tender romantic comedy.'},
  {id: 'hin12', title: 'Kuch Kuch Hota Hai', language: 'Hindi', genres: ['Romance','Drama'], year: 1998, poster: 'assets/posters/kuchkuch.jpg', desc: 'Popular romantic drama.'},
  {id: 'hin13', title: 'Bhaag Milkha Bhaag', language: 'Hindi', genres: ['Drama','Sports'], year: 2013, poster: 'assets/posters/bhaag.jpg', desc: 'Biopic sports film.'},
  {id: 'hin14', title: 'Swades', language: 'Hindi', genres: ['Drama'], year: 2004, poster: 'assets/posters/swades.jpg', desc: 'Social drama with heart.'},
  {id: 'hin15', title: 'Taare Zameen Par', language: 'Hindi', genres: ['Drama','Family'], year: 2007, poster: 'assets/posters/taare.jpg', desc: 'Repeating entry (intentional sample).'},
  {id: 'hin16', title: 'Sholay', language: 'Hindi', genres: ['Action','Drama'], year: 1975, poster: 'assets/posters/sholay.jpg', desc: 'Classic masala film.'},
  {id: 'hin17', title: 'Tanhaji', language: 'Hindi', genres: ['Action','History'], year: 2020, poster: 'assets/posters/tanhaji.jpg', desc: 'Historical action drama.'},
  {id: 'hin18', title: 'Article 15', language: 'Hindi', genres: ['Drama','Crime'], year: 2019, poster: 'assets/posters/article15.jpg', desc: 'Hard-hitting social drama.'},
  {id: 'hin19', title: 'Rang De Basanti', language: 'Hindi', genres: ['Drama'], year: 2006, poster: 'assets/posters/rangde.jpg', desc: 'Youth & activism drama.'},
  {id: 'hin20', title: 'Munnabhai M.B.B.S.', language: 'Hindi', genres: ['Comedy','Drama'], year: 2003, poster: 'assets/posters/munna.jpg', desc: 'Comedy with heart.'},

  // --- English (20)
  {id: 'eng1', title: 'Inception', language: 'English', genres: ['Action','Sci-Fi','Thriller'], year: 2010, poster: 'assets/posters/inception.jpg', desc: 'Mind-bending sci-fi thriller.'},
  {id: 'eng2', title: 'The Dark Knight', language: 'English', genres: ['Action','Drama'], year: 2008, poster: 'assets/posters/darkknight.jpg', desc: 'Superhero crime drama.'},
  {id: 'eng3', title: 'Interstellar', language: 'English', genres: ['Sci-Fi','Drama'], year: 2014, poster: 'assets/posters/interstellar.jpg', desc: 'Space exploration epic.'},
  {id: 'eng4', title: 'The Shawshank Redemption', language: 'English', genres: ['Drama'], year: 1994, poster: 'assets/posters/shawshank.jpg', desc: 'Powerful prison drama.'},
  {id: 'eng5', title: 'The Godfather', language: 'English', genres: ['Crime','Drama'], year: 1972, poster: 'assets/posters/godfather.jpg', desc: 'Classic crime saga.'},
  {id: 'eng6', title: 'Pulp Fiction', language: 'English', genres: ['Crime','Drama'], year: 1994, poster: 'assets/posters/pulpfiction.jpg', desc: 'Non-linear crime film.'},
  {id: 'eng7', title: 'The Matrix', language: 'English', genres: ['Action','Sci-Fi'], year: 1999, poster: 'assets/posters/matrix.jpg', desc: 'Groundbreaking sci-fi action.'},
  {id: 'eng8', title: 'Fight Club', language: 'English', genres: ['Drama','Thriller'], year: 1999, poster: 'assets/posters/fightclub.jpg', desc: 'Cult psychological drama.'},
  {id: 'eng9', title: 'Forrest Gump', language: 'English', genres: ['Drama','Comedy'], year: 1994, poster: 'assets/posters/forrest.jpg', desc: 'Life journey of Forrest.'},
  {id: 'eng10', title: 'The Social Network', language: 'English', genres: ['Drama'], year: 2010, poster: 'assets/posters/socialnetwork.jpg', desc: 'Founding of a social platform.'},
  {id: 'eng11', title: 'Gladiator', language: 'English', genres: ['Action','Drama'], year: 2000, poster: 'assets/posters/gladiator.jpg', desc: 'Epic historical action.'},
  {id: 'eng12', title: 'The Prestige', language: 'English', genres: ['Drama','Mystery'], year: 2006, poster: 'assets/posters/prestige.jpg', desc: 'Rival magicians tale.'},
  {id: 'eng13', title: 'The Lord of the Rings: The Fellowship of the Ring', language: 'English', genres: ['Fantasy','Action'], year: 2001, poster: 'assets/posters/lotr1.jpg', desc: 'Epic fantasy adventure.'},
  {id: 'eng14', title: 'The Lord of the Rings: The Two Towers', language: 'English', genres: ['Fantasy','Action'], year: 2002, poster: 'assets/posters/lotr2.jpg', desc: 'Continued fantasy saga.'},
  {id: 'eng15', title: 'The Lord of the Rings: The Return of the King', language: 'English', genres: ['Fantasy','Action'], year: 2003, poster: 'assets/posters/lotr3.jpg', desc: 'Epic conclusion.'},
  {id: 'eng16', title: 'Parasite', language: 'English', genres: ['Drama','Thriller'], year: 2019, poster: 'assets/posters/parasite.jpg', desc: 'Dark social satire (Korean but popular English release).'},
  {id: 'eng17', title: 'Whiplash', language: 'English', genres: ['Drama'], year: 2014, poster: 'assets/posters/whiplash.jpg', desc: 'Music school obsession tale.'},
  {id: 'eng18', title: 'The Lion King', language: 'English', genres: ['Animation','Drama'], year: 1994, poster: 'assets/posters/lionking.jpg', desc: 'Animated classic.'},
  {id: 'eng19', title: 'Saving Private Ryan', language: 'English', genres: ['War','Drama'], year: 1998, poster: 'assets/posters/saving.jpg', desc: 'Powerful war drama.'},
  {id: 'eng20', title: 'Mad Max: Fury Road', language: 'English', genres: ['Action'], year: 2015, poster: 'assets/posters/madmax.jpg', desc: 'High-octane action ride.'},
];

// --- Utility: DOM refs
const introEl = document.getElementById('intro');
const introBar = document.getElementById('introBar');
const skipIntroBtn = document.getElementById('skipIntro');
const appEl = document.getElementById('app');
const movieGrid = document.getElementById('movieGrid');
const languageSelect = document.getElementById('languageSelect');
const genreBtns = Array.from(document.querySelectorAll('.genre-btn'));
const searchInput = document.getElementById('searchInput');
const clearSearch = document.getElementById('clearSearch');
const countNum = document.getElementById('countNum');
const modalEl = document.getElementById('modal');
const modalBody = document.getElementById('modalBody');
const closeModal = document.getElementById('closeModal');

let activeGenre = 'all';
let activeLanguage = 'all';
let searchTerm = '';

// --- Intro: remove JS animation but keep intro visible ---
if (introBar) {
  introBar.style.width = '100%';
}

// Ensure app is visible on load and render movies (no intro hiding)
window.addEventListener('load', () => {
  if (appEl) appEl.classList.remove('hidden'); // show app immediately
  renderMovies(movies);
});

// Keep skip button functional (will hide intro if clicked)
if (skipIntroBtn) {
  skipIntroBtn.addEventListener('click', () => {
    if (introEl) introEl.classList.add('hidden');
  });
}

// --- Render movies ---
function renderMovies(list){
  if (!movieGrid) return;
  movieGrid.innerHTML = '';
  if (!list || list.length === 0){
    movieGrid.innerHTML = '<div style="grid-column:1/-1; padding:20px; text-align:center; color:#6b7280">No movies found.</div>';
    if (countNum) countNum.textContent = 0;
    return;
  }
  if (countNum) countNum.textContent = list.length;
  list.forEach(m => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <div class="poster"><img src="${m.poster}" alt="${m.title} poster" onerror="this.onerror=null;this.src='assets/posters/placeholder.jpg'"></div>
      <div class="card-body">
        <div class="card-title">${m.title}</div>
        <div class="card-meta">${m.language} • ${m.year} • ${m.genres.join(', ')}</div>
        <div class="card-actions">
          <button class="btn" data-id="${m.id}">Details</button>
          <button class="btn primary" data-watch="${m.id}">Recommend</button>
        </div>
      </div>
    `;
    movieGrid.appendChild(card);
  });
}

// --- Filtering logic ---
function filterMovies(){
  let out = movies.slice();
  if (activeLanguage !== 'all'){
    out = out.filter(m => m.language === activeLanguage);
  }
  if (activeGenre !== 'all'){
    out = out.filter(m => m.genres.includes(activeGenre));
  }
  if (searchTerm && searchTerm.trim() !== ''){
    const q = searchTerm.toLowerCase();
    out = out.filter(m => m.title.toLowerCase().includes(q) || (m.desc && m.desc.toLowerCase().includes(q)));
  }
  renderMovies(out);
}
if (languageSelect) {
  languageSelect.addEventListener('change', (e) => {
    activeLanguage = e.target.value;
    filterMovies();
  });
}
if (genreBtns && genreBtns.length){
  genreBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      genreBtns.forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      activeGenre = btn.dataset.genre;
      filterMovies();
    });
  });
}
if (searchInput) {
  searchInput.addEventListener('input', (e)=>{
    searchTerm = e.target.value;
    filterMovies();
  });
}
if (clearSearch) {
  clearSearch.addEventListener('click', ()=>{
    searchInput.value = '';
    searchTerm = '';
    filterMovies();
  });
}

// --- Delegate clicks for details and recommend ---
if (movieGrid) {
  movieGrid.addEventListener('click', (ev) => {
    const d = ev.target.dataset;
    if (d && d.id){
      openDetails(d.id);
    }
    if (d && d.watch){
      recommendMovie(d.watch);
    }
  });
}

function openDetails(id){
  const m = movies.find(x=>x.id===id);
  if (!m) return;
  if (!modalBody || !modalEl) return;
  modalBody.innerHTML = `
    <div class="modal-poster"><img src="${m.poster}" alt="${m.title}" onerror="this.onerror=null;this.src='assets/posters/placeholder.jpg'" style="width:100%;height:100%;object-fit:cover;border-radius:8px"></div>
    <div class="modal-info">
      <h2>${m.title} <small style="color:#6b7280">(${m.year})</small></h2>
      <p style="margin:8px 0;color:#374151">${m.desc}</p>
      <p class="card-meta">Language: ${m.language} &nbsp; • &nbsp; Genres: ${m.genres.join(', ')}</p>
      <div style="margin-top:14px; display:flex; gap:8px">
        <button class="btn primary" id="modalRecommend">Get Recommendation</button>
        <button class="btn" id="modalClose">Close</button>
      </div>
    </div>
  `;
  modalEl.classList.remove('hidden');

  const btnClose = document.getElementById('modalClose');
  if (btnClose) btnClose.addEventListener('click', () => modalEl.classList.add('hidden'));
  const btnRec = document.getElementById('modalRecommend');
  if (btnRec) btnRec.addEventListener('click', ()=> {
    const recs = getRecommendations(id, 4);
    showRecommendationsInModal(recs);
  });
}

if (closeModal) closeModal.addEventListener('click', ()=> modalEl.classList.add('hidden'));
if (modalEl) modalEl.addEventListener('click', (e)=>{ if (e.target === modalEl) modalEl.classList.add('hidden') });

// --- Recommendation logic: simple similarity by language + shared genres ---
function getRecommendations(movieId, limit=4){
  const base = movies.find(m=>m.id===movieId);
  if (!base) return [];
  const candidates = movies
    .filter(m=>m.id !== movieId)
    .map(m=>{
      let score = 0;
      if (m.language === base.language) score += 20;
      const sharedGenres = m.genres.filter(g => base.genres.includes(g)).length;
      score += sharedGenres * 10;
      score -= Math.abs((m.year || 2000) - (base.year || 2000)) * 0.1;
      return {...m, score};
    })
    .sort((a,b)=>b.score - a.score)
    .slice(0, limit);
  return candidates;
}

function showRecommendationsInModal(recs){
  if (!modalBody) return;
  const html = recs.map(r=>`
    <div style="display:flex; gap:10px; align-items:center; margin:8px 0;">
      <img src="${r.poster}" alt="${r.title}" onerror="this.onerror=null;this.src='assets/posters/placeholder.jpg'" style="width:64px;height:96px;object-fit:cover;border-radius:6px">
      <div>
        <div style="font-weight:600">${r.title}</div>
        <div style="font-size:12px;color:#6b7280">${r.language} • ${r.genres.join(', ')}</div>
      </div>
    </div>
  `).join('');
  modalBody.innerHTML = `
    <h3>Recommended for you</h3>
    <div>${html}</div>
    <div style="margin-top:12px; text-align:right">
      <button class="btn" id="modalBack">Back</button>
      <button class="btn primary" id="modalClose2">Close</button>
    </div>
  `;
  const back = document.getElementById('modalBack');
  const close2 = document.getElementById('modalClose2');
  if (back) back.addEventListener('click', () => modalEl.classList.add('hidden'));
  if (close2) close2.addEventListener('click', ()=> modalEl.classList.add('hidden'));
}

function recommendMovie(id){
  const recs = getRecommendations(id, 3);
  const titles = recs.map(r=>r.title).join('\n - ');
  alert('Because you chose this, you might also like:\n - ' + titles);
}
