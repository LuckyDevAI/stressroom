import { Link } from "react-router-dom";
import { CircleUserRound, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

export default function AccountButton({ onOpen }: { onOpen?: () => void }) {
  const { session, loading } = useAuth();
  if (loading) return null;
  if (!session) return <Button asChild size="sm"><Link to="/auth"><LogIn className="mr-2 h-4 w-4" />Accedi</Link></Button>;
  if (onOpen) return <Button variant="outline" size="icon" aria-label="Account" title="Account" onClick={onOpen}><CircleUserRound className="h-5 w-5" /></Button>;
  return <Button asChild variant="outline" size="icon" aria-label="Account" title="Account"><Link to="/" state={{ openProfile: true }}><CircleUserRound className="h-5 w-5" /></Link></Button>;
}
