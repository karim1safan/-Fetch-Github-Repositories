export function renderError(message, icon) {
  const showData = document.querySelector(".show-data");
  showData.innerHTML = `
    <div class="error">
      <i class="fa-solid ${icon}"></i>
      <span>${message}</span>
    </div>
  `;
}