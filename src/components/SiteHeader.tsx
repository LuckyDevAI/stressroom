import { Link } from "react-router-dom";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import AccountButton from "@/components/AccountButton";
import iconSkull from "@/assets/icon-angry-1.png";

export default function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-5">
      <Link to="/" className="flex items-center gap-3 font-display text-lg font-bold"><img src={iconSkull} alt="" className="h-10 w-10" />Stress Room</Link>
      <div className="flex items-center gap-2">
        <Button asChild variant="ghost" size="sm"><Link to="/download"><Download className="mr-2 h-4 w-4" />Download</Link></Button>
        <LanguageSwitcher />
        <AccountButton />
      </div>
    </header>
  );
}
