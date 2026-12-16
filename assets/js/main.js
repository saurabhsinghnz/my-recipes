const searchInput = document.getElementById("recipe-search");
const cards = document.querySelectorAll("#recipe-grid .recipe-card");
const recipeCount = document.getElementById("recipe-count");
const noResults = document.getElementById("no-results");

function filterRecipes() {
  const query = searchInput.value.toLowerCase().trim();
  let visibleCount = 0;

  cards.forEach((card) => {
    const searchableText = `${card.dataset.search} ${card.textContent}`.toLowerCase();
    card.hidden = !searchableText.includes(query);
    if (!card.hidden) visibleCount++;
  });

  recipeCount.textContent = `${visibleCount} ${visibleCount === 1 ? "recipe" : "recipes"}`;
  noResults.hidden = visibleCount !== 0;
}

searchInput.addEventListener("input", filterRecipes);
filterRecipes();
