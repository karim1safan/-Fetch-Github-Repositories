import { validationEmptyUsername } from "./ValidateEmptyUsername.js";
import { renderLoading } from "./RenderLoading.js";
import { renderError } from "./RenderError.js";
import { fetchRepos } from "./FetchRepos.js";
import { renderRepos } from "./renderRepos.js";

import { saveDate } from "./saveData.js";
import { loadData } from "./loadData.js";

const btn = document.querySelector(".get-button");
const input = document.querySelector("input");

// Load saved data on page load
window.addEventListener("DOMContentLoaded", () => {
  const { repos, username } = loadData();
  if (repos && username) {
    input.value = username;
    renderRepos(repos);
  }
});

btn.addEventListener("click", async () => {
  const username = input.value.trim();

  if (!validationEmptyUsername(username)) return;

  try {
    renderLoading();

    const repos = await fetchRepos(username);

    saveDate(username, repos);

    renderRepos(repos);
  } catch (error) {
    renderError(error.message);
  }
});


