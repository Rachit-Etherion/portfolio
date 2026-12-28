import { profile } from "@/content/site";

export default function Footer() {
  return (
    <footer className="border-t py-8">
      <div className="container-page flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>{profile.location}</p>
      </div>
    </footer>
  );
}
