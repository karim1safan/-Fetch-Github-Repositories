
export function saveDate(username, repos) {
  localStorage.setItem("repos", JSON.stringify(repos));
  localStorage.setItem("username", username);
}