const albumInfo = {
  "young-forever": {
    title: "The Most Beautiful Moment in Life: Young Forever",
    artist: "BTS",
    image: "assets/albums/young-forever.png",
    spotify: "https://open.spotify.com/album/1k5bJ8l5oL5xxVBVHjil09",
    description: "Fusing alternative hip-hop, EDM, and emotional R&B, BTS's The Most Beautiful Moment in Life: Young Forever captures the bittersweet, fragile essence of youth—where growing up is an uncertain, painful, yet fleetingly brilliant journey."
  },
  "dangerous-woman": {
    title: "Dangerous Woman",
    artist: "Ariana Grande",
    image: "assets/albums/dangerous-woman.jpg",
    spotify: "https://open.spotify.com/album/5X7x18kW3mVIvnuNeedM6b",
    description: "Blending sleek pop, R&B, and sultry synth-funk, Ariana Grande's Dangerous Woman marks her artistic evolution into a confident, powerhouse vocalist. The album channels themes of female empowerment, independence, and unapologetic desire."
  },
  "yours-truly": {
    title: "Yours Truly",
    artist: "Ariana Grande",
    image: "assets/albums/yours-truly.png",
    spotify: "https://open.spotify.com/album/6czdbbMtGbAkZ6ud2OMTcg",
    description: "Blending 1990s R&B, retro soul, and sparkling pop on hits like \"The Way,\" Ariana Grande's debut album Yours Truly showcases her signature whistle-register vocals and Mariah Carey-inspired sound. The record captures the sweet, romantic innocence of young love and infatuation."
  },
  "love-yourself": {
    title: "LOVE YOURSELF 結 'Answer'",
    artist: "BTS",
    image: "assets/albums/love-yourself.jpg",
    spotify: "https://open.spotify.com/album/43wFM1HquliY3iwKWzPN4y",
    description: "Blending pop, hip-hop, R&B, and traditional Korean sounds on tracks like \"IDOL,\" BTS's LOVE YOURSELF 結 'Answer' concludes their iconic series with a powerful message of self-acceptance, affirming that loving yourself—flaws and all—is the beginning of true love."
  },
  "hounds-of-love": {
    title: "Hounds of Love",
    artist: "Kate Bush",
    image: "assets/albums/hounds-of-love.png",
    spotify: "https://open.spotify.com/album/5G5UwqPsxDKpxJLX4xsyuh",
    description: "Hounds of Love balances accessible hits with fearless experimentation.\nIts first half features classics and captures the thrill and vulnerability of love.\nThe second half, \"The Ninth Wave,\" is a conceptual suite about fighting to survive while stranded at sea overnight."
  }
};

const stage = document.querySelector(".orbit-stage");
const cards = [...document.querySelectorAll(".album-card")];
const detail = document.querySelector(".album-detail");
const detailCover = detail?.querySelector(".album-detail__cover");
const detailTitle = detail?.querySelector(".album-detail__title");
const detailArtist = detail?.querySelector(".album-detail__artist");
const detailSpotify = detail?.querySelector(".album-detail__spotify");
const detailDescription = detail?.querySelector(".album-detail__description");
let orbitRotation = 0;

function positionAlbums() {
  if (!stage) return;
  const radius = stage.getBoundingClientRect().width * 0.38;
  cards.forEach((card) => {
    const baseAngle = Number.parseFloat(getComputedStyle(card).getPropertyValue("--angle")) || 0;
    const angle = (baseAngle + orbitRotation) * Math.PI / 180;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    card.style.left = `calc(50% + ${x}px)`;
    card.style.top = `calc(50% + ${y}px)`;
  });
}

function selectAlbum(card) {
  const album = albumInfo[card.dataset.album];
  if (!album || !detailCover || !detailTitle || !detailArtist || !detailSpotify || !detailDescription) return;

  cards.forEach((item) => item.setAttribute("aria-pressed", String(item === card)));
  detailCover.src = album.image;
  detailTitle.textContent = album.title;
  detailArtist.textContent = album.artist;
  detailSpotify.href = album.spotify;
  detailDescription.textContent = album.description;
}

cards.forEach((card) => {
  card.addEventListener("pointerenter", () => selectAlbum(card));
  card.addEventListener("focus", () => selectAlbum(card));
  card.addEventListener("click", () => selectAlbum(card));
});

stage?.addEventListener("pointermove", (event) => {
  if (event.pointerType !== "mouse") return;
  const bounds = stage.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  orbitRotation = x * 64 + y * 18;
  positionAlbums();
});

window.addEventListener("resize", positionAlbums);
positionAlbums();
