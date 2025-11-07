import TaskList from "../components/Tasks/TaskList";
import TasksForm from "../components/Tasks/TasksForm";
import LayoutClient from "../layouts/LayoutClient";
import ProtectedRoute from "./ProtectedRoute";


const tasksRoutes = [
  {
    path: "/tasks",
    element: (
      <ProtectedRoute>
        <LayoutClient />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        Component: TaskList,
      },
      {
        path: "/tasks/form",
        Component: TasksForm,
      },
      {
        path: "/tasks/form/:id",
        Component: TasksForm,
      },
     
    ],
  },
];
export default tasksRoutes;
