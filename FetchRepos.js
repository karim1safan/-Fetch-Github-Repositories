
// https://api.github.com/users/karim1safan/repos?per_page=7&page=1
const API_BASE = "https://api.github.com/users";



export async function fetchRepos(username) {
  const response = await fetch(`${API_BASE}/${username}/repos`);

  if (!response.ok) {
    throw new Error("User Not Found or API limit Exceeded");
  }

  return await response.json();
}
