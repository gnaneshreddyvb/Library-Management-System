import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Provider } from "react-redux";
import { store } from "./store/store.js";
import { getUser } from "./store/slices/authSlice.js";

store.dispatch(getUser()).then(() => {
  console.log("Redux state after getUser:", store.getState().auth);
});

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <App />
  </Provider> 
);