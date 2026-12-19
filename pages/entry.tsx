import { createRoot } from "react-dom/client";
import { createRouter, RouterProvider } from "@tanstack/react-router";
import { routeTree } from "../src/routeTree.gen";
import "./styles.css";

const basepath = import.meta.env.BASE_URL.replace(/\/$/, "") || "/";
const router = createRouter({ routeTree, basepath });
const element = document.getElementById("root");
if (!element) throw new Error("Missing root element");
createRoot(element).render(<RouterProvider router={router} />);
