import { renderError } from "./RenderError.js";

export function validationEmptyUsername(username) {
  if (!username) {
    renderError("Please enter a username!", "fa-circle-exclamation");
    return false;
  }

  return true;
}