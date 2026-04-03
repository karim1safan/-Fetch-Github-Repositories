
export let currentPage = 1;
export const perPage = 4;


export function resetPage() {
  currentPage = 1;
} 

export function nextPage() {
  currentPage++;
}

export function prevPage() {
  currentPage--;
}