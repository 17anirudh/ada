import { Slideshow, ExternalSites, Middle } from "@/components/slideshow";

export default function Home() {
  return (
    <>
      <main className="w-full flex flex-col justify-center items-center gap-15">
        <Slideshow />
        <Middle />
        <ExternalSites />
      </main>
      <footer className="w-full flex flex-col justify-center items-center gap-2 p-4 border-t">
        <p>Last Updated: 17 Jun 2026</p>
        <p className="max-w-sm text-center">© Build this website as an assingment given by ADA executive and only publically available data is shown.</p>
        <p>Designed and Developed by <a href="https://17anirudh.vercel.app/" target="_blank" className="underline text-primary">Anirudh</a>.</p>
      </footer>
    </>
  );
}