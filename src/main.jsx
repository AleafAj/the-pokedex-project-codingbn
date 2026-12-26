import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Root from "../App.js";

/* createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
) */

createRoot(document.querySelector("#root")).render(<Root />);
