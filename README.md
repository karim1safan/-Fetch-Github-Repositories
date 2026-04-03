# 🔍 GitHub Explorer

**Discover and explore GitHub repositories instantly.** Enter any GitHub username to view their public repositories with star counts, programming languages, and preview links. Built with modern web technologies for a fast, responsive experience.

A clean, minimal web app that makes exploring GitHub repositories fun and easy. Perfect for developers, recruiters, and anyone curious about open-source projects.

---

## 🚀 Features

- 🔍 **Instant Search** - Enter any GitHub username to fetch their repositories
- ⭐ **Rich Repository Info** - View repository names, star counts, and programming languages
- 🔗 **Preview Links** - Direct links to live demos when available
- 📱 **Fully Responsive** - Works perfectly on desktop, tablet, and mobile
- 💾 **Data Persistence** - Remembers your last search with localStorage
- 🎨 **Modern UI** - Glassmorphism design with smooth animations
- ⚡ **Fast & Lightweight** - No frameworks, just vanilla JavaScript
- 🛡️ **Error Handling** - Graceful handling of invalid users or API limits

---

## 📸 Preview

![screenshot](assets/demo.png)

---

## 🛠 Technologies Used

- **HTML5** - Semantic markup and accessibility
- **CSS3** - Modern styling with CSS Grid, Flexbox, and animations
- **JavaScript (ES6+)** - Modular architecture with async/await
- **GitHub REST API** - Fetch repository data
- **Font Awesome** - Beautiful icons
- **Google Fonts** - Modern typography

## 📁 Project Structure

```
fetch-github-repos/
├── index.html          # Main HTML file
├── script.js           # Main application logic
├── style.css           # Styling and animations
├── assets/             # Static assets (icons, images)
└── modules/            # Modular JavaScript files
    ├── ValidateEmptyUsername.js
    ├── RenderLoading.js
    ├── RenderError.js
    ├── FetchRepos.js
    ├── renderRepos.js
    ├── renderRepoCard.js
    ├── saveData.js
    └── loadData.js
```

## 🚀 Quick Start

1. **Open the app** in your browser
2. **Enter a GitHub username** (try "torvalds", "gaearon", or "sindresorhus")
3. **Click Search** to view their repositories
4. **Explore** - Click repository names to visit GitHub, or preview links for live demos

---

### ✅ What You Should Do

- Rename `yourusername` and `your-repo-name` to your actual GitHub username and repository.
- Optionally add a `preview.png` screenshot in your repo.
- Add a `LICENSE` file if you want open-source licensing.

Want me to generate this as a downloadable `.md` file for you?
