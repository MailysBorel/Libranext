import Link from "next/link";

export default function HomePage() {
  return (
    <main className="container py-5">
      <div className="p-5 bg-white rounded-3 shadow-sm">
        <h1 className="display-5 fw-bold">Bienvenue sur LibraNext</h1>
        <p className="col-md-8 fs-5 text-body-secondary">
          Explorez le catalogue de notre bibliothèque, vérifiez la disponibilité
          des ouvrages et consultez leurs fiches détaillées.
        </p>
        <Link href="/livres" className="btn btn-primary btn-lg">
          Voir le catalogue
        </Link>
      </div>
    </main>
  );
}