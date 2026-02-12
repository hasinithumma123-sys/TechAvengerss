// Main Application Logic for Style Sense-AI
class StyleSenseApp {
  constructor() {
    this.currentView = 'generate';
    this.currentStep = 0;
    this.formInputs = {
      gender: 'male',
      skinTone: 'medium',
      occasion: 'Casual Brunch',
      vibe: 'Minimalist',
      weather: 'mild',
      colorPreference: '',
      bodyType: 'Rectangle'
    };
    this.init();
  }

  init() {
    // Check if user is logged in
    const user = Storage.getStoredUser();
    if (user) {
      this.showMainApp(user);
    } else {
      this.showOnboarding();
    }
  }

  showOnboarding() {
    document.getElementById('onboarding-screen').classList.add('active');
    document.getElementById('main-app').classList.remove('active');

    const form = document.getElementById('onboarding-form');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const username = document.getElementById('username-input').value.trim();
      if (username) {
        const user = { username, id: Date.now().toString() };
        Storage.saveUser(user);
        this.showMainApp(user);
      }
    });
  }

  showMainApp(user) {
    document.getElementById('onboarding-screen').classList.remove('active');
    document.getElementById('main-app').classList.add('active');
    document.getElementById('user-name').textContent = user.username;

    this.setupNavigation();
    this.setupLogout();
    this.renderCurrentView();
  }

  setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
      item.addEventListener('click', () => {
        const view = item.dataset.view;
        this.switchView(view);

        // Update active state
        navItems.forEach(n => n.classList.remove('active'));
        item.classList.add('active');
      });
    });
  }

  setupLogout() {
    document.getElementById('logout-btn').addEventListener('click', () => {
      Storage.clearUser();
      location.reload();
    });
  }

  switchView(viewName) {
    // Hide all views
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));

    // Show selected view
    document.getElementById(`${viewName}-view`).classList.add('active');
    this.currentView = viewName;
    this.renderCurrentView();
  }

  renderCurrentView() {
    switch (this.currentView) {
      case 'generate':
        this.renderGenerator();
        break;
      case 'wardrobe':
        this.renderWardrobe();
        break;
      case 'analysis':
        this.renderAnalysis();
        break;
      case 'history':
        this.renderHistory();
        break;
    }
  }

  renderGenerator() {
    const container = document.getElementById('generator-container');
    container.innerHTML = this.getGeneratorHTML();
    this.setupGeneratorListeners();
  }

  getGeneratorHTML() {
    const steps = [
      { title: 'The Basics', icon: 'user' },
      { title: 'The Crowd', icon: 'map' },
      { title: 'The Style', icon: 'sparkles' },
      { title: 'The Vision', icon: 'scissors' }
    ];

    return `
      <div class="generator-wrapper">
        <div class="step-indicator">
          ${steps.map((step, idx) => `
            <div class="step ${idx === this.currentStep ? 'active' : ''} ${idx < this.currentStep ? 'completed' : ''}">
              <div class="step-icon">${this.getIcon(step.icon)}</div>
              <span class="step-label">${step.title}</span>
            </div>
          `).join('')}
        </div>

        <div class="generator-form glass-card">
          ${this.getStepContent()}
          
          <div class="form-actions">
            ${this.currentStep > 0 ? '<button class="btn-secondary" id="back-btn">← Back</button>' : ''}
            ${this.currentStep < 3 ?
        '<button class="btn-primary flex-1" id="next-btn">Continue →</button>' :
        '<button class="btn-primary flex-1" id="generate-btn">✨ Generate My Unique Design</button>'
      }
          </div>
        </div>
      </div>
    `;
  }

  getStepContent() {
    switch (this.currentStep) {
      case 0:
        return `
          <div class="form-step">
            <div class="input-group">
              <label>Identify As</label>
              <div class="option-grid">
                ${['male', 'female', 'other'].map(g => `
                  <button class="option-btn ${this.formInputs.gender === g ? 'selected' : ''}" data-field="gender" data-value="${g}">
                    ${g.charAt(0).toUpperCase() + g.slice(1)}
                    ${this.formInputs.gender === g ? '<span class="check">✓</span>' : ''}
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="input-group">
              <label>Skin Tone Analysis</label>
              <div class="option-grid">
                ${StylistEngine.SKIN_TONES.map(tone => `
                  <button class="option-btn ${this.formInputs.skinTone === tone.id ? 'selected' : ''}" data-field="skinTone" data-value="${tone.id}">
                    ${tone.label}
                    ${this.formInputs.skinTone === tone.id ? '<span class="check">✓</span>' : ''}
                  </button>
                `).join('')}
              </div>
            </div>
          </div>
        `;
      case 1:
        return `
          <div class="form-step">
            <div class="input-group">
              <label>The Occasion</label>
              <div class="option-grid">
                ${StylistEngine.OCCASIONS.map(occ => `
                  <button class="option-btn ${this.formInputs.occasion === occ ? 'selected' : ''}" data-field="occasion" data-value="${occ}">
                    ${occ}
                    ${this.formInputs.occasion === occ ? '<span class="check">✓</span>' : ''}
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="input-group">
              <label>Weather Conditions</label>
              <div class="option-grid">
                ${['mild', 'hot', 'cold'].map(w => `
                  <button class="option-btn ${this.formInputs.weather === w ? 'selected' : ''}" data-field="weather" data-value="${w}">
                    ${w.charAt(0).toUpperCase() + w.slice(1)}
                    ${this.formInputs.weather === w ? '<span class="check">✓</span>' : ''}
                  </button>
                `).join('')}
              </div>
            </div>
          </div>
        `;
      case 2:
        return `
          <div class="form-step">
            <div class="input-group">
              <label>Style Vibe</label>
              <div class="option-grid">
                ${StylistEngine.VIBES.map(vibe => `
                  <button class="option-btn ${this.formInputs.vibe === vibe ? 'selected' : ''}" data-field="vibe" data-value="${vibe}">
                    ${vibe}
                    ${this.formInputs.vibe === vibe ? '<span class="check">✓</span>' : ''}
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="input-group">
              <label>Specific Color Preference (Optional)</label>
              <input type="text" class="text-input" id="color-input" placeholder="e.g. Royal Blue..." value="${this.formInputs.colorPreference}">
            </div>
          </div>
        `;
      case 3:
        return `
          <div class="form-step">
            <div class="input-group">
              <label>Body Type</label>
              <div class="option-grid">
                ${StylistEngine.BODY_TYPES.map(type => `
                  <button class="option-btn ${this.formInputs.bodyType === type ? 'selected' : ''}" data-field="bodyType" data-value="${type}">
                    ${type}
                    ${this.formInputs.bodyType === type ? '<span class="check">✓</span>' : ''}
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="ai-ready-banner">
              <p>Ready to generate your unique design?</p>
              <div class="ai-badge">🎨 AI Personalized Selection Active</div>
            </div>
          </div>
        `;
    }
  }

  setupGeneratorListeners() {
    // Option buttons
    document.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const field = btn.dataset.field;
        const value = btn.dataset.value;
        this.formInputs[field] = value;
        this.renderGenerator();
      });
    });

    // Color input
    const colorInput = document.getElementById('color-input');
    if (colorInput) {
      colorInput.addEventListener('input', (e) => {
        this.formInputs.colorPreference = e.target.value;
      });
    }

    // Navigation buttons
    const backBtn = document.getElementById('back-btn');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        this.currentStep--;
        this.renderGenerator();
      });
    }

    const nextBtn = document.getElementById('next-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        this.currentStep++;
        this.renderGenerator();
      });
    }

    const generateBtn = document.getElementById('generate-btn');
    if (generateBtn) {
      generateBtn.addEventListener('click', () => {
        this.generateOutfit();
      });
    }
  }

  generateOutfit() {
    const container = document.getElementById('generator-container');
    container.innerHTML = '<div class="loading-state">✨ Styling your life...</div>';

    setTimeout(() => {
      const outfit = StylistEngine.generateOutfitRecommendation(this.formInputs);
      Storage.saveOutfit(outfit);
      this.showOutfitResult(outfit);
    }, 1500);
  }

  showOutfitResult(outfit) {
    const container = document.getElementById('generator-container');
    container.innerHTML = `
      <div class="outfit-result">
        <div class="result-grid">
          <div class="result-details glass-card">
            <div class="result-header">
              <h3>${outfit.title}</h3>
              <span class="badge">Tailored for ${this.formInputs.gender}</span>
            </div>

            <p class="result-description">"${outfit.description}"</p>

            <div class="outfit-items">
              ${outfit.items.map(item => `
                <div class="outfit-item">
                  <span class="item-type">${item.type}</span>
                  <span class="item-name">${item.name}</span>
                </div>
              `).join('')}
            </div>

            <div class="hairstyle-tip">
              <h4>✂️ Hairstyle Tip</h4>
              <p>${outfit.hairstyle}</p>
            </div>

            <div class="color-palette">
              <h4>🎨 Recommended Colors</h4>
              <div class="color-chips">
                ${outfit.colorPalette.map(color => `<span class="color-chip">${color}</span>`).join('')}
              </div>
            </div>
          </div>

          <div class="result-visual">
            <div class="ai-verdict glass-card">
              <h3>The AI Verdict</h3>
              <p>${outfit.explanation}</p>
            </div>

            <div class="outfit-image-container glass-card">
              <h3>Visual Representation</h3>
              <div class="image-wrapper">
                <img 
                  src="${outfit.image}" 
                  alt="${outfit.title}" 
                  class="outfit-image"
                  onerror="this.onerror=null; this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22600%22%3E%3Crect width=%22400%22 height=%22600%22 fill=%22%23111%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 fill=%22%23D4AF37%22 font-size=%2220%22%3EStyle Reference%3C/text%3E%3C/svg%3E';"
                  loading="lazy"
                >
              </div>
              <p class="image-caption">Professional styling reference for your ${this.formInputs.bodyType} body type</p>
            </div>

            <button class="btn-secondary full-width" id="start-over-btn">Start Over</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('start-over-btn').addEventListener('click', () => {
      this.currentStep = 0;
      this.renderGenerator();
    });
  }

  renderWardrobe() {
    const container = document.getElementById('wardrobe-container');
    const items = Storage.getWardrobe();

    container.innerHTML = `
      <div class="wardrobe-grid">
        <div class="wardrobe-sidebar">
          <div class="glass-card wardrobe-form">
            <h3>➕ Add to Wardrobe</h3>
            <form id="wardrobe-form">
              <div class="input-group">
                <label>Item Name</label>
                <input type="text" class="text-input" id="item-name" placeholder="e.g., Black Leather Jacket" required>
              </div>
              <div class="input-group">
                <label>Category</label>
                <select class="text-input" id="item-category">
                  <option value="Top">Top</option>
                  <option value="Bottom">Bottom</option>
                  <option value="Dress">Dress</option>
                  <option value="Outerwear">Outerwear</option>
                  <option value="Shoes">Shoes</option>
                  <option value="Accessory">Accessory</option>
                </select>
              </div>
              <button type="submit" class="btn-primary full-width">Add Item</button>
            </form>
          </div>

          <div class="glass-card wardrobe-analysis">
            <h3>✨ Wardrobe Analysis</h3>
            <p>Let AI analyze your collection to generate new outfit combinations from what you already own.</p>
            ${items.length < 3 ?
        '<div class="warning-box">⚠️ Add at least 3 items to unlock AI analysis.</div>' :
        '<button class="btn-secondary full-width" id="analyze-btn">Run AI Analysis</button><div id="analysis-results"></div>'
      }
          </div>
        </div>

        <div class="wardrobe-items">
          <div class="wardrobe-header">
            <h3>Your Collection</h3>
            <span class="item-count">${items.length} Items Total</span>
          </div>
          <div class="items-grid">
            ${items.length === 0 ?
        '<div class="empty-state">👔 Your wardrobe is empty. Start adding items!</div>' :
        items.map(item => `
                <div class="wardrobe-item glass-card">
                  <div class="item-icon">👔</div>
                  <div class="item-info">
                    <h4>${item.name}</h4>
                    <span class="category">${item.category}</span>
                  </div>
                  <button class="delete-btn" data-id="${item.id}">🗑️</button>
                </div>
              `).join('')
      }
          </div>
        </div>
      </div>
    `;

    this.setupWardrobeListeners();
  }

  setupWardrobeListeners() {
    const form = document.getElementById('wardrobe-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('item-name').value;
        const category = document.getElementById('item-category').value;
        Storage.saveWardrobeItem({ name, category, id: Date.now().toString() });
        this.renderWardrobe();
      });
    }

    document.querySelectorAll('.delete-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        Storage.deleteWardrobeItem(btn.dataset.id);
        this.renderWardrobe();
      });
    });

    const analyzeBtn = document.getElementById('analyze-btn');
    if (analyzeBtn) {
      analyzeBtn.addEventListener('click', () => {
        const items = Storage.getWardrobe();
        const combinations = StylistEngine.analyzeWardrobe(items);
        const resultsDiv = document.getElementById('analysis-results');
        resultsDiv.innerHTML = `
          <div class="analysis-tips">
            ${combinations.map(tip => `<div class="tip">${tip}</div>`).join('')}
          </div>
        `;
      });
    }
  }

  renderAnalysis() {
    const container = document.getElementById('analysis-container');
    container.innerHTML = `
      <div class="analysis-grid">
        <div class="upload-section glass-card">
          <div class="upload-area" id="upload-area">
            <input type="file" id="photo-input" accept="image/*" style="display: none;">
            <div id="preview-container"></div>
            <div class="upload-placeholder">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
              <p>Click or drag to upload your outfit photo</p>
              <span>JPG, PNG up to 5MB</span>
            </div>
          </div>
          <p class="upload-hint">"Upload a photo of your current outfit to receive an AI-powered rating and styling suggestions."</p>
          <button class="btn-primary full-width" id="analyze-photo-btn" style="display: none;">✨ Rate My Fit</button>
        </div>

        <div class="rating-results" id="rating-results">
          <div class="glass-card empty-results">
            <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>
            <h3>Awaiting Analysis</h3>
            <p>Once you upload a photo, the AI verdict will appear here with detailed suggestions.</p>
          </div>
        </div>
      </div>
    `;

    this.setupAnalysisListeners();
  }

  setupAnalysisListeners() {
    const uploadArea = document.getElementById('upload-area');
    const photoInput = document.getElementById('photo-input');
    const analyzeBtn = document.getElementById('analyze-photo-btn');
    const previewContainer = document.getElementById('preview-container');

    uploadArea.addEventListener('click', () => photoInput.click());

    photoInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          previewContainer.innerHTML = `<img src="${e.target.result}" alt="Preview" class="photo-preview">`;
          analyzeBtn.style.display = 'block';
        };
        reader.readAsDataURL(file);
      }
    });

    if (analyzeBtn) {
      analyzeBtn.addEventListener('click', () => {
        const resultsDiv = document.getElementById('rating-results');
        resultsDiv.innerHTML = '<div class="loading-state">🔍 Analyzing Frame...</div>';

        setTimeout(() => {
          const rating = StylistEngine.rateOutfitPhoto();
          resultsDiv.innerHTML = `
            <div class="rating-card glass-card">
              <div class="score-section">
                <h3>Style Score</h3>
                <div class="stars">
                  ${Array(10).fill(0).map((_, i) => `
                    <span class="star ${i < rating.score ? 'filled' : ''}">★</span>
                  `).join('')}
                </div>
                <div class="score-number">${rating.score}<span>/10</span></div>
                <p>Excellent color coordination! You've nailed the contemporary look.</p>
              </div>
            </div>

            <div class="suggestions-card glass-card">
              <h4>Styling Suggestions</h4>
              <div class="suggestions-list">
                ${rating.suggestions.map(s => `
                  <div class="suggestion">
                    <span class="suggestion-icon">✨</span>
                    <p>${s}</p>
                  </div>
                `).join('')}
              </div>
            </div>
          `;
        }, 2500);
      });
    }
  }

  renderHistory() {
    const container = document.getElementById('history-container');
    const history = Storage.getHistory();

    if (history.length === 0) {
      container.innerHTML = `
        <div class="empty-history">
          <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
          <h3>No Styles Yet</h3>
          <p>Generate your first outfit to see your personal style journey here.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div class="history-grid">
        ${history.map(outfit => `
          <div class="history-card glass-card">
            <div class="history-badge">AI Design</div>
            <h4>${outfit.title}</h4>
            <p class="history-description">"${outfit.description}"</p>
            <div class="history-items">
              ${outfit.items.slice(0, 3).map(item => `
                <div class="history-item">
                  <span>${item.type}</span>
                  <strong>${item.name}</strong>
                </div>
              `).join('')}
            </div>
            <div class="history-footer">
              <span class="optimized-badge">✨ Optimized Fit</span>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  getIcon(name) {
    const icons = {
      user: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>',
      map: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>',
      sparkles: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>',
      scissors: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="6" r="3"></circle><circle cx="6" cy="18" r="3"></circle><line x1="20" y1="4" x2="8.12" y2="15.88"></line><line x1="14.47" y1="14.48" x2="20" y2="20"></line><line x1="8.12" y1="8.12" x2="12" y2="12"></line></svg>'
    };
    return icons[name] || '';
  }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new StyleSenseApp();
});
