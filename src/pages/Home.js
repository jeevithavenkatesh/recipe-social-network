import React, { useState } from "react";
import RecipeCard from "../components/RecipeCard";

function Home() {

  const [search, setSearch] = useState("");

  const recipes = [
    {
      id: 1,
      title: "Chicken Biryani",
      description: "Traditional spicy biryani",
      image:
        "https://images.unsplash.com/photo-1701579231349-2fcb2d4e6ea5"
    },
    {
      id: 2,
      title: "Paneer Butter Masala",
      description: "Creamy Indian curry",
      image:
        "https://images.unsplash.com/photo-1631452180519-c014fe946bc7"
    },
    {
      id: 3,
      title: "Masala Dosa",
      description: "South Indian breakfast",
      image:
        "https://images.unsplash.com/photo-1668236543090-82eba5ee5976"
    }
  ];

  const filteredRecipes = recipes.filter((recipe) =>
    recipe.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="container mt-4">

      <h2>Latest Recipes</h2>

      <input
        type="text"
        className="form-control mb-4"
        placeholder="Search recipes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredRecipes.map((recipe) => (
        <RecipeCard
          key={recipe.id}
          title={recipe.title}
          description={recipe.description}
          image={recipe.image}
        />
      ))}

    </div>
  );
}

export default Home;