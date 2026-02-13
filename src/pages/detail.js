window.addEventListener("DOMContentLoaded", () => {
  const detail = document.getElementById("detail");
  const status = document.getElementById("status");

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  async function loadDetail() {
    if (!status || !detail) {
      console.error("No existe detail o status");
      return;
    }

    status.textContent = "Loading...";

    try {
      const res = await fetch(`https://api.jikan.moe/v4/anime/${id}`);
      const data = await res.json();

      const anime = data.data;

      status.textContent = "";

      const imageUrl =
        anime.images?.webp?.large_image_url ||
        anime.images?.jpg?.large_image_url;

      detail.innerHTML = `

        ${imageUrl ? `<img src="${imageUrl}" alt="${anime.title}">` : ""}

        <div class="detail-info">

          <h2>${anime.title}</h2>

          <p>${anime.synopsis || "No synopsis available."}</p>

          <p><b>Started:</b> ${anime.aired?.from || "Unknown"}</p>
          <p><b>Ended:</b> ${anime.aired?.to || "Unknown"}</p>

          <h3>Other titles:</h3>

          <ul>
            ${
              anime.titles
                ? anime.titles.map((t) => `<li>${t.title}</li>`).join("")
                : ""
            }
          </ul>

        </div>
      `;
    } catch (e) {
      console.error(e);
      status.textContent = "Error loading detail ❌";
    }
  }

  if (!id) {
    status.textContent = "No anime selected";
  } else {
    loadDetail();
  }
});
