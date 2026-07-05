import AppRoutes from "./routes/AppRoutes";
import useAuth from "./hooks/useAuth";

export default function App() {
  useAuth();

  return <AppRoutes />;
}