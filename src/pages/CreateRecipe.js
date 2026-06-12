import React from "react";

function CreateRecipe() {
  return (
    <div className="container mt-5">
      <h2>Create Recipe</h2>

      <form>
        <input
          type="text"
          className="form-control mb-3"
          placeholder="Recipe Title"
        />

        <textarea
          className="form-control mb-3"
          placeholder="Description"
        />

        <textarea
          className="form-control mb-3"
          placeholder="Ingredients"
        />

        <textarea
          className="form-control mb-3"
          placeholder="Instructions"
        />

        <button className="btn btn-warning">
          Add Recipe
        </button>
      </form>
    </div>
  );
}

export default CreateRecipe;