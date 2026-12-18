const DEFAULT_API_KEY = 'AIzaSyDQ3gLnVB6zab1jVIQOsC5AEkZ1bkifQyY';
const DEFAULT_CX = 'e729a51b08cf84f5b';
const STORAGE_KEY_SAVED = 'preppulse_saved_items';

let activeTab = 'live';
let lastResults = [];
let lastQuery = '';

const companyInput = document.getElementById('companyInput');
const roleInput = document.getElementById('roleInput');
const topicSelect = document.getElementById('topicSelect');
const resultsContainer = document.getElementById('resultsContainer');
const embedContainer = document.getElementById('embedContainer');
const savedCount = document.getElementById('savedCount');

function getSavedItems() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY_SAVED) || '[]'); }
  catch { return []; }
}

function updateSavedCount() {
  savedCount.textContent = getSavedItems().length;
}

function saveBookmark(item) {
  const list = getSavedItems();
  if (!list.some((x) => x.link === item.link)) {
    list.unshift({ title: item.title, link: item.link, snippet: item.snippet });
    localStorage.setItem(STORAGE_KEY_SAVED, JSON.stringify(list.slice(0, 50)));
    updateSavedCount();
    alert('Saved to your Saved Notes tab!');
  } else {
    alert('Already saved.');
  }
}

function removeBookmark(link) {
  const list = getSavedItems().filter((x) => x.link !== link);
  localStorage.setItem(STORAGE_KEY_SAVED, JSON.stringify(list));
  updateSavedCount();
  renderCurrentTab();
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildQuickLinksHtml(company, role) {
  const target = [company, role].filter(Boolean).join(' ').trim() || 'software engineer';
  const enc = (q) => 'https://www.google.com/search?q=' + encodeURIComponent(q);
  return `
    <div class="quick-links">
      <p style="margin:0 0 0.5rem; font-size:0.9rem; color:#334155;">Instant live Google search links for <strong>${escapeHtml(target)}</strong>:</p>
      <a href="${enc(target + ' interview questions and answers')}" target="_blank" rel="noopener">Interview Questions</a>
      <a href="${enc(target + ' interview process rounds glassdoor')}" target="_blank" rel="noopener">Interview Process & Rounds</a>
      <a href="${enc(company + ' company overview products latest news')}" target="_blank" rel="noopener">Company Overview & News</a>
      <a href="${enc(target + ' salary india')}" target="_blank" rel="noopener">Salary (India)</a>
      <a href="${enc(company + ' careers jobs india')}" target="_blank" rel="noopener">Latest Jobs</a>
    </div>
  `;
}

function renderCurrentTab() {
  const company = companyInput.value.trim();
  const role = roleInput.value.trim();

  if (activeTab === 'embed') {
    resultsContainer.style.display = 'none';
    embedContainer.style.display = 'block';
    return;
  }

  resultsContainer.style.display = 'block';
  embedContainer.style.display = 'none';

  if (activeTab === 'links') {
    if (!company) {
      resultsContainer.innerHTML = '<div class="empty">Enter a company name above to generate direct Google shortcuts.</div>';
      return;
    }
    resultsContainer.innerHTML = buildQuickLinksHtml(company, role);
    return;
  }

  if (activeTab === 'saved') {
    const saved = getSavedItems();
    if (!saved.length) {
      resultsContainer.innerHTML = '<div class="empty">No saved items yet. Click "Save" on any live result.</div>';
      return;
    }
    resultsContainer.innerHTML = saved.map((item) => `
      <div class="result-item">
        <a class="result-title" href="${escapeHtml(item.link)}" target="_blank" rel="noopener">${escapeHtml(item.title)}</a>
        <div class="result-url">${escapeHtml(item.link)}</div>
        <p class="result-snippet">${escapeHtml(item.snippet)}</p>
        <div class="btn-row" style="margin-top:0.45rem;">
          <button class="outline" onclick="removeBookmark('${escapeHtml(item.link).replace(/'/g, "\\'")}')">Remove</button>
        </div>
      </div>
    `).join('');
    return;
  }

  if (!lastResults.length) {
    resultsContainer.innerHTML = '<div class="empty">Type any company name above and click <strong>Search Live on Google</strong>.</div>';
    return;
  }

  resultsContainer.innerHTML = `
    <div style="font-size:0.85rem; color:#475569; margin-bottom:0.5rem;">
      Showing live Google results for: <strong>${escapeHtml(lastQuery)}</strong>
    </div>
    ${lastResults.map((item, idx) => `
      <div class="result-item">
        <a class="result-title" href="${escapeHtml(item.link)}" target="_blank" rel="noopener">${escapeHtml(item.title)}</a>
        <div class="result-url">${escapeHtml(item.displayLink || item.link)}</div>
        <p class="result-snippet">${escapeHtml(item.snippet)}</p>
        <div class="btn-row" style="margin-top:0.45rem;">
          <button class="outline" onclick="saveBookmark(lastResults[${idx}])">Save</button>
        </div>
      </div>
    `).join('')}
  `;
}

async function runLiveSearch() {
  const company = companyInput.value.trim();
  const role = roleInput.value.trim();
  const topic = topicSelect.value;

  if (!company) {
    alert('Please enter a company name.');
    companyInput.focus();
    return;
  }

  lastQuery = [company, role, topic].filter(Boolean).join(' ');
  activeTab = 'live';
  document.querySelectorAll('.tab').forEach((t) => t.classList.toggle('active', t.dataset.tab === 'live'));
  resultsContainer.style.display = 'block';
  embedContainer.style.display = 'none';
  resultsContainer.innerHTML = '<div class="empty">Fetching live data from Google...</div>';

  try {
    const url = `https://www.googleapis.com/customsearch/v1?key=${encodeURIComponent(DEFAULT_API_KEY)}&cx=${encodeURIComponent(DEFAULT_CX)}&q=${encodeURIComponent(lastQuery)}&num=10`;
    const res = await fetch(url);
    const data = await res.json();

    if (data.error) {
      throw new Error(data.error.message || 'Google API Error');
    }

    lastResults = data.items || [];
    if (!lastResults.length) {
      resultsContainer.innerHTML = `<div class="empty">No results returned for "${escapeHtml(lastQuery)}".</div>${buildQuickLinksHtml(company, role)}`;
      return;
    }
    renderCurrentTab();
  } catch (err) {
    resultsContainer.innerHTML = `
      <div class="status err" style="margin-bottom:0.75rem;">
        API message: ${escapeHtml(err.message)} — try the <strong>Embedded Google Search</strong> tab or direct shortcuts below.
      </div>
      ${buildQuickLinksHtml(company, role)}
    `;
  }
}

document.getElementById('searchBtn').onclick = runLiveSearch;
document.getElementById('clearBtn').onclick = () => {
  companyInput.value = '';
  roleInput.value = '';
  lastResults = [];
  renderCurrentTab();
};

document.querySelectorAll('.chip').forEach((chip) => {
  chip.onclick = () => {
    companyInput.value = chip.dataset.company;
    runLiveSearch();
  };
});

document.querySelectorAll('.tab').forEach((tab) => {
  tab.onclick = () => {
    activeTab = tab.dataset.tab;
    document.querySelectorAll('.tab').forEach((t) => t.classList.toggle('active', t === tab));
    renderCurrentTab();
  };
});

[companyInput, roleInput].forEach((el) => {
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') runLiveSearch();
  });
});

updateSavedCount();
