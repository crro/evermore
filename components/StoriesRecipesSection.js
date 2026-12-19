'use client';

import { useState } from 'react';
import StoryForm from './StoryForm';
import RecipeForm from './RecipeForm';
import StoryList from './StoryList';
import RecipeList from './RecipeList';

const TABS = [
  { id: 'stories', label: 'Recuerdos' },
  { id: 'recipes', label: 'Recetas' },
];

export default function StoriesRecipesSection({
  stories,
  recipes,
  addStoryAction,
  addRecipeAction,
}) {
  const [activeTab, setActiveTab] = useState('stories');

  return (
    <div className="stories-recipes">
      <div className="toggle-shell">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              className={`toggle-button ${isActive ? 'active' : ''}`.trim()}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === 'stories' ? (
        <>
          <div className="card">
            <div className="card-content">
              <h3>Comparte un recuerdo</h3>
              <StoryForm action={addStoryAction} />
            </div>
          </div>
          <StoryList stories={stories} />
        </>
      ) : (
        <>
          <div className="card">
            <div className="card-content">
              <h3>Guardar una receta</h3>
              <RecipeForm action={addRecipeAction} />
            </div>
          </div>
          <RecipeList recipes={recipes} />
        </>
      )}
    </div>
  );
}
