import { renderApp } from "./app";
import "./style.css";

const root = document.querySelector<HTMLDivElement>("#app");

if (!root) {
  throw new Error("App root not found");
}

renderApp(root, {
  productName: import.meta.env.VITE_PRODUCT_NAME ?? "Validated MVP"
});
