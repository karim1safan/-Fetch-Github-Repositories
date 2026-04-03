import { renderError } from "./RenderError.js";
import { renderRepoCard } from "./renderRepoCard.js";


export function renderRepos(repos) {
  if (!repos.length) {
    renderError("No public repositories found", "fa-lock");
    return;
  }

  const showData = document.querySelector(".show-data");
  showData.innerHTML = repos
    .map((repo, idx) => {
      return renderRepoCard(repo, idx);
    })
    .join("");
}
