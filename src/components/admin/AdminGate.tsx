import { ReactNode } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useIsAdmin } from "@/hooks/useIsAdmin";
import { Button } from "@/components/ui/button";
import { Loader2, ShieldOff } from "lucide-react";

const AdminGate = ({ children }: { children: ReactNode }) => {
  const { session, loading: authLoading } = useAuth();
  const { isAdmin, loading: roleLoading } = useIsAdmin();
  const navigate = useNavigate();

  if (authLoading || roleLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!session) return <Navigate to="/auth" replace />;

  if (!isAdmin) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4 bg-background">
        <div className="max-w-md text-center space-y-4">
          <ShieldOff className="w-12 h-12 mx-auto text-destructive" />
          <h1 className="text-3xl font-black">Accesso negato</h1>
          <p className="text-muted-foreground">Non hai i permessi per accedere a questa pagina.</p>
          <Button className="h-12 px-8" onClick={() => navigate("/")}>Torna all'app</Button>
        </div>
      </main>
    );
  }

  return <>{children}</>;
};

export default AdminGate;