import { useState } from "react";
import { Flag } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

/**
 * Lightweight UGC reporting affordance, required by Apple 1.2 / Google UGC policy
 * even when the app does not persist user content. Submissions are sent to support
 * via mailto so we don't need a backend endpoint.
 */
const ReportButton = () => {
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");

  const submit = () => {
    const subject = encodeURIComponent("[Stress Room] Segnalazione contenuto");
    const body = encodeURIComponent(msg || "(nessun dettaglio fornito)");
    window.location.href = `mailto:support@stressroom.fun?subject=${subject}&body=${body}`;
    toast.success("Grazie, la tua segnalazione è stata aperta nel tuo client mail.");
    setOpen(false);
    setMsg("");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label="Segnala un problema"
          title="Segnala un problema"
          className="flex items-center gap-1.5 rounded-full border border-border bg-card/60 px-3 py-2 text-xs font-display font-bold uppercase tracking-widest text-muted-foreground backdrop-blur transition-colors hover:border-destructive/50 hover:text-destructive"
        >
          <Flag className="h-3.5 w-3.5" />
          Segnala
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Segnala un problema</DialogTitle>
          <DialogDescription>
            Hai visto qualcosa di inappropriato, offensivo o un bug? Raccontacelo.
            Le tue segnalazioni ci aiutano a tenere Stress Room sicura.
          </DialogDescription>
        </DialogHeader>
        <Textarea
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          placeholder="Descrivi cosa è successo..."
          rows={5}
        />
        <DialogFooter>
          <Button variant="ghost" onClick={() => setOpen(false)}>
            Annulla
          </Button>
          <Button onClick={submit}>Invia segnalazione</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ReportButton;