'use client';

import { useEffect, useState } from 'react';

function formatDisplayDate(timestamp) {
  if (!timestamp) return '';
  const date = new Date(`${timestamp}Z`);
  if (Number.isNaN(date.getTime())) {
    return '';
  }
  return new Intl.DateTimeFormat('es', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export default function RecipeList({ recipes }) {
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  useEffect(() => {
    if (!selectedRecipe) {
      return undefined;
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setSelectedRecipe(null);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedRecipe]);

  function closeModal() {
    setSelectedRecipe(null);
  }

  if (!recipes?.length) {
    return (
      <div className="empty-state">
        Aun no hay recetas. Agrega un plato favorito para compartirlo siempre.
      </div>
    );
  }

  return (
    <>
      <div className="cards-grid">
        {recipes.map((recipe) => {
          const ingredients = recipe.ingredients
            .split('\n')
            .map((line) => line.trim())
            .filter(Boolean);
          const instructions = recipe.instructions
            .split('\n')
            .map((line) => line.trim())
            .filter(Boolean);
          const preview = ingredients[0] || instructions[0] || '';

          return (
            <article key={recipe.id} className="card card-compact">
              <div className="card-content">
                <header className="recipe-meta">
                  <div className="chip">
                    {recipe.author ? `Compartido por ${recipe.author}` : 'Favorita de la familia'}
                  </div>
                  <h3>{recipe.title}</h3>
                  <p className="card-date">{formatDisplayDate(recipe.createdAt)}</p>
                </header>
                {preview && <p className="card-snippet">{preview}</p>}
                <button type="button" className="pill-button" onClick={() => setSelectedRecipe(recipe)}>
                  Ver receta
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {selectedRecipe && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={closeModal}
        >
          <div className="modal-card" onClick={(event) => event.stopPropagation()}>
            <header className="modal-header">
              <div className="chip">
                {selectedRecipe.author
                  ? `Compartido por ${selectedRecipe.author}`
                  : 'Favorita de la familia'}
              </div>
              <h3>{selectedRecipe.title}</h3>
              <p className="card-date">{formatDisplayDate(selectedRecipe.createdAt)}</p>
              <button type="button" className="modal-close" onClick={closeModal}>
                Cerrar
              </button>
            </header>
            <div className="modal-body">
              <section>
                <h4>Ingredientes</h4>
                <ul className="ingredients-list">
                  {selectedRecipe.ingredients
                    .split('\n')
                    .map((line) => line.trim())
                    .filter(Boolean)
                    .map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                </ul>
              </section>
              <section className="instructions">
                <h4>Indicaciones</h4>
                {selectedRecipe.instructions
                  .split('\n')
                  .map((line) => line.trim())
                  .filter(Boolean)
                  .map((step, index) => (
                    <p key={index}>{step}</p>
                  ))}
              </section>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
