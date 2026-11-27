import Link from "next/link";

export default function LivreNotFound() {
  return (
    <main className="container py-5 text-center">
      <h1>Livre introuvable</h1>
      <p className="text-body-secondary">
        Désolé, l&apos;ouvrage que vous recherchez n&apos;existe pas dans notre catalogue.
      </p>
      <Link href="/livres" className="btn btn-primary">
        Retour au catalogue
      </Link>
    </main>
  );
}