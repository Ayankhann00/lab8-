// 🎨 PRESET CARD COLORS
const gradients = [
  ["#f6d365", "#fda085"],
  ["#fbc2eb", "#a6c1ee"],
  ["#ffecd2", "#fcb69f"],
  ["#a1c4fd", "#c2e9fb"],
  ["#d4fc79", "#96e6a1"],
  ["#84fab0", "#8fd3f4"],
  ["#fccb90", "#d57eeb"],
];

function getRecipes() {
  return JSON.parse(localStorage.getItem("recipes") || "[]");
}

function saveRecipes(recipes) {
  localStorage.setItem("recipes", JSON.stringify(recipes));
}

function showRecipes() {
  const recipes = getRecipes();
  const recipesDiv = document.getElementById("recipes");

  if (recipes.length === 0) {
    recipesDiv.innerHTML =
      "<p style='text-align:center;color:#555;'>No recipes added yet 🍽️</p>";
    return;
  }

  recipesDiv.innerHTML = recipes
    .map((recipe, index) => {
      const [start, end] = gradients[index % gradients.length];
      return `
        <div class="recipe-card" style="--start:${start}; --end:${end}">
          <h3>${recipe.name}</h3>
          <strong>Ingredients:</strong>
          <div>${recipe.ingredients.replace(/\n/g, "<br>")}</div>
          <strong>Instructions:</strong>
          <div>${recipe.instructions.replace(/\n/g, "<br>")}</div>
          <button class="delete-btn" onclick="removeRecipe(${index})">Remove</button>
        </div>`;
    })
    .join("");
}

function removeRecipe(index) {
  const recipes = getRecipes();
  if (confirm(`Remove recipe "${recipes[index].name}"?`)) {
    recipes.splice(index, 1);
    saveRecipes(recipes);
    showRecipes();
  }
}

document.getElementById("recipe-form").onsubmit = function (e) {
  e.preventDefault();
  const name = document.getElementById("recipe-name").value.trim();
  const ingredients = document
    .getElementById("recipe-ingredients")
    .value.trim();
  const instructions = document
    .getElementById("recipe-instructions")
    .value.trim();

  if (!name || !ingredients || !instructions) {
    alert("Please fill out all fields!");
    return;
  }

  const recipes = getRecipes();
  recipes.push({ name, ingredients, instructions });
  saveRecipes(recipes);
  this.reset();
  showRecipes();
};

window.onload = showRecipes;
