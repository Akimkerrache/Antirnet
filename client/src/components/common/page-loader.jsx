import { LoaderCircle } from "lucide-react";
import Logo from "@/assets/logo.png";

function PageLoader() {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-[100] flex min-h-screen items-center justify-center bg-background/25 p-4 backdrop-blur-[2px]"
    >
      <div className="glass-card flex w-full max-w-xs flex-col items-center rounded-3xl px-8 py-9">
        <img
          src={Logo}
          alt="Antirnet"
          className="h-16 w-52 object-contain"
        />
        <LoaderCircle
          aria-hidden="true"
          className="mt-5 h-8 w-8 animate-spin text-asugen-blue"
        />
      </div>
    </div>
  );
}

export default PageLoader;
