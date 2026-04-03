export function loadData() {
  const repos = JSON.parse(localStorage.getItem("repos"));
  const username = localStorage.getItem("username");

  return { repos, username };
}
