import { Component } from "react";
import LayoutClient from "../layouts/LayoutClient";
import ProtectedRoute from "./ProtectedRoute";
import ListProjects from "../components/Projects/ListProjects";
import ProjectsForm from "../components/Projects/ProjectsForm";
import DetailProjects from "../components/Projects/DetailProjects";

const clientRoutes = [
  {
    path: "/projects",
    element: (
      <ProtectedRoute>
        <LayoutClient />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        Component: ListProjects,
      },
      {
        path: "form",
        Component: ProjectsForm,
      },
      {
        path: "form/:id",
        Component: ProjectsForm,
      },
      {
        path: "detail/:id",
        Component: DetailProjects,
      },
    ],
  },
];
export default clientRoutes;
