import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const CrisisDialog = ({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) => (
  <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Non sei solo</DialogTitle>
        <DialogDescription>
          Sembra un momento difficile. Stress Room non è un servizio di aiuto: parla subito con qualcuno.
        </DialogDescription>
      </DialogHeader>
      <ul className="space-y-2 text-sm">
        <li>🇮🇹 Emergenza: <a className="font-mono underline" href="tel:112">112</a></li>
        <li>🇮🇹 Telefono Amico: <a className="font-mono underline" href="tel:0223272327">02 2327 2327</a></li>
        <li>🌍 <a className="underline" href="https://findahelpline.com" target="_blank" rel="noopener noreferrer">findahelpline.com</a></li>
      </ul>
    </DialogContent>
  </Dialog>
);
export default CrisisDialog;
