
const recipes = [
    {
      title: "Tarte aux pommes",
      description: "Une tarte maison croustillante avec des pommes caramélisées.",
      image: "./pizza.jpg"
    },
    {
      title: "Pâtes à la carbonara",
      description: "Des pâtes crémeuses au lard, un vrai régal italien.",
      image: "./handlers/images/Carbonara.jpg"
    },
    {
      title: "Gâteau au chocolat fondant",
      description: "Un fondant intense au chocolat noir, facile et rapide.",
      image: "./TarteTatin.jpg"
    }
  ];

  function displayRecipes(filter = "") {
    const container = document.getElementById("recipes");
    container.innerHTML = "";
  
    const filtered = recipes.filter(r =>
      r.title.toLowerCase().includes(filter.toLowerCase())
    );
  
    if (filtered.length === 0) {
      container.innerHTML = "<p>Aucune recette trouvée.</p>";
      return;
    }
  
    filtered.forEach(recipe => {
      const card = document.createElement("div");
      card.className = "recipe-card";
      card.innerHTML = `
        <img src="${recipe.image}" alt="${recipe.title}" />
        <div class="recipe-content">
          <h3>${recipe.title}</h3>
          <p>${recipe.description}</p>
        </div>
      `;
      container.appendChild(card);
    });
  }

  displayRecipes();

  document.getElementById("search").addEventListener("input", (e) => {
    displayRecipes(e.target.value);
  });
  