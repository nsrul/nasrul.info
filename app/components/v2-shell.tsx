import { Footer } from "./footer";
import { V2Header } from "./v2-header";

export function V2Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="v2">
      <V2Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
