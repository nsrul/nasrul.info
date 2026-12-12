import { Footer } from "./footer";
import { Nav } from "./nav";

export function Shell({ children, mono = false }: { children: React.ReactNode; mono?: boolean }) {
  return (
    <>
      <main className="site-main">
        <div className="frame">
          <Nav />
          {children}
        </div>
      </main>
      <Footer mono={mono} />
    </>
  );
}
