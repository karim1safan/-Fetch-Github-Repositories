export function renderLoading() {
  const showData = document.querySelector(".show-data");
  showData.innerHTML = `
    <div class="loading">
      <div class="spinner"></div>
    </div>`;
}