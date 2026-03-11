import React, { useState } from 'react';
import './App.css';
import recipes from './data/recipes';

function RecipeCard({ recipe, onClick }) {
  return (
    <div
      className="recipe-card"
      style={{ background: recipe.color, borderTop: `4px solid ${recipe.accentColor}` }}
      onClick={() => onClick(recipe)}
    >
      <div className="card-emoji">{recipe.emoji}</div>
      <h3 className="card-title" style={{ color: recipe.accentColor }}>{recipe.name}</h3>
      <p className="card-desc">{recipe.description}</p>
      <div className="card-meta">
        <span className="meta-tag">⏱ {recipe.prepTime}</span>
        <span className="meta-tag">👤 {recipe.servings} serving</span>
        <span
          className="meta-tag difficulty"
          style={{
            background: recipe.difficulty === 'Easy' ? '#c8e6c9' :
              recipe.difficulty === 'Medium' ? '#fff9c4' : '#ffccbc',
            color: recipe.difficulty === 'Easy' ? '#1b5e20' :
              recipe.difficulty === 'Medium' ? '#f57f17' : '#bf360c',
          }}
        >
          {recipe.difficulty}
        </span>
      </div>
      <button className="view-btn" style={{ background: recipe.accentColor }}>
        View Recipe
      </button>
    </div>
  );
}

function RecipeModal({ recipe, onClose }) {
  const [activeTab, setActiveTab] = useState('ingredients');

  if (!recipe) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        onClick={e => e.stopPropagation()}
        style={{ borderTop: `6px solid ${recipe.accentColor}` }}
      >
        <button className="close-btn" onClick={onClose}>✕</button>

        <div className="modal-header">
          <span className="modal-emoji">{recipe.emoji}</span>
          <div>
            <h2 className="modal-title" style={{ color: recipe.accentColor }}>{recipe.name}</h2>
            <p className="modal-desc">{recipe.description}</p>
            <div className="modal-meta">
              <span className="meta-tag">⏱ {recipe.prepTime}</span>
              <span className="meta-tag">👤 {recipe.servings} serving(s)</span>
              <span
                className="meta-tag difficulty"
                style={{
                  background: recipe.difficulty === 'Easy' ? '#c8e6c9' :
                    recipe.difficulty === 'Medium' ? '#fff9c4' : '#ffccbc',
                  color: recipe.difficulty === 'Easy' ? '#1b5e20' :
                    recipe.difficulty === 'Medium' ? '#f57f17' : '#bf360c',
                }}
              >
                {recipe.difficulty}
              </span>
            </div>
          </div>
        </div>

        <div className="tab-bar">
          <button
            className={`tab ${activeTab === 'ingredients' ? 'active' : ''}`}
            style={activeTab === 'ingredients' ? { borderBottom: `3px solid ${recipe.accentColor}`, color: recipe.accentColor } : {}}
            onClick={() => setActiveTab('ingredients')}
          >
            Ingredients
          </button>
          <button
            className={`tab ${activeTab === 'steps' ? 'active' : ''}`}
            style={activeTab === 'steps' ? { borderBottom: `3px solid ${recipe.accentColor}`, color: recipe.accentColor } : {}}
            onClick={() => setActiveTab('steps')}
          >
            Steps
          </button>
          <button
            className={`tab ${activeTab === 'tips' ? 'active' : ''}`}
            style={activeTab === 'tips' ? { borderBottom: `3px solid ${recipe.accentColor}`, color: recipe.accentColor } : {}}
            onClick={() => setActiveTab('tips')}
          >
            Tips
          </button>
        </div>

        <div className="tab-content">
          {activeTab === 'ingredients' && (
            <ul className="ingredient-list">
              {recipe.ingredients.map((ing, i) => (
                <li key={i} className="ingredient-item">
                  <span className="ing-dot" style={{ background: recipe.accentColor }}></span>
                  <span className="ing-name">{ing.name}</span>
                  <span className="ing-amount">{ing.amount}</span>
                </li>
              ))}
            </ul>
          )}

          {activeTab === 'steps' && (
            <ol className="steps-list">
              {recipe.steps.map((step, i) => (
                <li key={i} className="step-item">
                  <span className="step-num" style={{ background: recipe.accentColor }}>{i + 1}</span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
          )}

          {activeTab === 'tips' && (
            <div className="tips-section">
              <ul className="tips-list">
                {recipe.tips.map((tip, i) => (
                  <li key={i} className="tip-item">
                    <span className="tip-icon">💡</span>
                    <p>{tip}</p>
                  </li>
                ))}
              </ul>
              <div className="note-box" style={{ background: recipe.color, borderLeft: `4px solid ${recipe.accentColor}` }}>
                <strong>Note:</strong> {recipe.note}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [search, setSearch] = useState('');

  const filtered = recipes.filter(r =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header className="hero">
        <div className="hero-content">
          <div className="hero-leaf">🌿</div>
          <h1 className="hero-title">Paan Recipes</h1>
          <p className="hero-subtitle">
            Discover the art of making traditional & modern Paan — the beloved South Asian betel leaf delicacy
          </p>
          <input
            className="search-bar"
            type="text"
            placeholder="Search recipes..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </header>

      <main className="main">
        <div className="section-header">
          <h2>Our Recipes ({filtered.length})</h2>
          <p>Click any card to see the full recipe</p>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <span>🔍</span>
            <p>No recipes found for "{search}"</p>
          </div>
        ) : (
          <div className="card-grid">
            {filtered.map(recipe => (
              <RecipeCard key={recipe.id} recipe={recipe} onClick={setSelectedRecipe} />
            ))}
          </div>
        )}

        <div className="info-banner">
          <h3>🌿 About Paan</h3>
          <p>
            Paan is a preparation combining betel leaf with areca nut and various fillings. It has been
            part of South Asian, Southeast Asian, and East Asian cultures for thousands of years.
            Used as a mouth freshener, digestive aid, and offered at celebrations, paan carries deep
            cultural significance. Sweet, non-tobacco varieties are a delicious treat enjoyed by all ages.
          </p>
        </div>
      </main>

      <footer className="footer">
        <p>Made with 🌿 | Paan Recipe App</p>
      </footer>

      {selectedRecipe && (
        <RecipeModal recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />
      )}
    </div>
  );
}
