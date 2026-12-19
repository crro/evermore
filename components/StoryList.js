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

export default function StoryList({ stories }) {
  const [selectedStory, setSelectedStory] = useState(null);

  useEffect(() => {
    if (!selectedStory) {
      return undefined;
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setSelectedStory(null);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedStory]);

  function closeModal() {
    setSelectedStory(null);
  }

  if (!stories?.length) {
    return (
      <div className="empty-state">
        Aun no hay recuerdos. Se la primera persona en sumar uno.
      </div>
    );
  }

  return (
    <>
      <div className="cards-grid">
        {stories.map((story) => {
          const snippet = story.content
            ? story.content.replace(/\s+/g, ' ').trim().slice(0, 140)
            : '';

          return (
            <article key={story.id} className="card card-compact">
              <div className="card-content">
                <header>
                  <div className="chip">
                    {story.author
                      ? `Compartido por ${story.author}`
                      : 'Compartido con amor'}
                  </div>
                  <h3>{story.title || 'Recuerdo sin titulo'}</h3>
                  <p className="card-date">{formatDisplayDate(story.createdAt)}</p>
                </header>
                {snippet && <p className="card-snippet">{snippet}...</p>}
                <button type="button" className="pill-button" onClick={() => setSelectedStory(story)}>
                  Leer recuerdo
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {selectedStory && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={closeModal}
        >
          <div className="modal-card" onClick={(event) => event.stopPropagation()}>
            <header className="modal-header">
              <div className="chip">
                {selectedStory.author
                  ? `Compartido por ${selectedStory.author}`
                  : 'Compartido con amor'}
              </div>
              <h3>{selectedStory.title || 'Recuerdo sin titulo'}</h3>
              <p className="card-date">{formatDisplayDate(selectedStory.createdAt)}</p>
              <button type="button" className="modal-close" onClick={closeModal}>
                Cerrar
              </button>
            </header>
            <div className="modal-body">
              {selectedStory.content.split('\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
