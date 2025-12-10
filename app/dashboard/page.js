import ProtectedRoute from "../../components/ProtectedRoute";

export default function Dashboard() {
  return (
    <ProtectedRoute>
      <h1 style={{ textAlign: "center", marginTop: 50 }}>Welcome to Dashboard 🙏 </h1>
    </ProtectedRoute>
  );
}
