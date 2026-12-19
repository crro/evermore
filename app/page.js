import StoriesRecipesSection from '../components/StoriesRecipesSection';
import { addRecipe, addStory } from './actions';
import { getRecipes, getStories } from '../lib/data';
import { honoree } from '../lib/profile';

export default function HomePage() {
  const stories = getStories();
  const recipes = getRecipes();

  return (
    <main>
      <section className="hero">
        <div className="hero-grid">
          <div className="hero-content">
            {/* <span className="hero-eyebrow">Evermore para</span> */}
            <h1 className="hero-title">{honoree.name}</h1>
            <p className="hero-subtitle">{honoree.tagline}</p>
            <p>{honoree.description}</p>
          </div>
          {honoree.heroImageUrl && (
            <div className="hero-portrait">
              <img
                src={honoree.heroImageUrl}
                alt={`Retrato de ${honoree.name}`}
                loading="eager"
              />
            </div>
          )}
        </div>
      </section>

      <section className="media-card">
        <h3>Album de fotos y videos</h3>
        <p>
          Sube tus fotos, notas de voz y videos al album compartido. Cada recuerdo
          mantiene cerca a {honoree.name.split(' ')[0] || 'quien amamos'}.
        </p>
        <a
          className="media-button"
          href={honoree.googlePhotosLink}
          target="_blank"
          rel="noreferrer"
        >
          Abrir album compartido -&gt;
        </a>
      </section>

      <section className="section">
        <div className="section-header section-header-centered">
          <div>
            <h2 className="section-title">Recuerdos y recetas</h2>
            <p className="section-subtitle">
              Alterna entre recuerdos y sabores para seguir celebrando su vida.
            </p>
          </div>
        </div>
        <StoriesRecipesSection
          stories={stories}
          recipes={recipes}
          addStoryAction={addStory}
          addRecipeAction={addRecipe}
        />
      </section>
    </main>
  );
}
