export function renderRepoCard(repo, idx) {
  return `
    <div class="repo-box" style="animation-delay: ${idx * 0.05}s">
      <div class="repo-content">
        <div class="repo-info">
          <div class="repo-name">
            <i class="fa-solid fa-folder" ></i>
            ${repo.name}
          </div>

          <div class="repo-language">
            ${repo.language ? `<span class="language-badge">${repo.language}</span>` : ''}
          </div>
        </div>
        <div class="repo-actions">
          <a href="${repo.html_url}" target="_blank">
            Visit
            <i class="fa-solid fa-arrow-up-right-from-square"></i>
          </a>
          <span class="stars">
            ${repo.stargazers_count}
            <i class="fa-solid fa-star"></i>
          </span>
          ${repo.homepage !== null ? `<a href="${repo.homepage}" target="_blank" class="preview-link">
            <i class="fa-solid fa-link"></i>
            Preview
          </a>` : ''}
        </div>
      </div>
    </div>`;
}
