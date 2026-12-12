import { V2Shell } from "@/components/v2-shell";
import { gallery } from "@/lib/content";

export const metadata = { title: "Photography | Nasrul Huda" };

export default function V2PhotosPage() {
  return (
    <V2Shell>
      <section className="narrow" style={{ paddingTop: 48 }}>
        <h1 className="label">photos</h1>
        <div className="shots" style={{ marginTop: 24 }}>
          {gallery.map((photo) => (
            <img key={photo.src} src={photo.src} alt={photo.alt} />
          ))}
        </div>
      </section>
    </V2Shell>
  );
}
