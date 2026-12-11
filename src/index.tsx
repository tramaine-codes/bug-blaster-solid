/* @refresh reload */
import { render } from "@solidjs/web";

import App from "./App";
import "./index.css";

const root = document.getElementById("root");

// biome-ignore lint/style/noNonNullAssertion: disable lint rule
render(() => <App />, root!);
