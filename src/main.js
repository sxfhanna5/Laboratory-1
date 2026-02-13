window.addEventListener("DOMContentLoaded", () => {
  const list = document.getElementById("anime-list");
  const status = document.getElementById("status");

  async function loadAnime() {
    if (!status || !list) {
      console.error("No existe status o anime-list");
      return;
    }

    status.textContent = "Loading...";

    try {
      const res = await fetch("https://api.jikan.moe/v4/anime");
      const data = await res.json();

      if (data.data.length === 0) {
        status.textContent = "No anime found";
        return;
      }

      status.textContent = "";

      data.data.forEach((anime) => {
        const card = document.createElement("div");
        card.className = "card";

        const imageUrl =
          anime.images?.webp?.large_image_url ||
          anime.images?.jpg?.large_image_url;
        card.innerHTML = `
  <img 
    src="${
      anime.images?.webp?.large_image_url || anime.images?.jpg?.large_image_url
    }"
    alt="${anime.title}"
  >

  <div class="card-content">
    <h3>${anime.title}</h3>

    <p>${anime.synopsis || "No synopsis"}</p>

    <a href="./src/pages/detail.html?id=${anime.mal_id}">
      <button>Ver más</button>
    </a>
  </div>
`;

        list.appendChild(card);
      });
    } catch (e) {
      console.error(e);
      status.textContent = "Error";
    }
  }

  loadAnime();
});
