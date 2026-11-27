import Link from "next/link";
import { notFound } from "next/navigation";
import { getLivre } from "@/lib/api";

export default async function LivrePage({ params }) {
  const { id } = await params;
  const livre = await getLivre(id);

  if (!livre) {
    notFound();
  }

  return (
    <main className="container py-4">
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link href="/">Accueil</Link>
          </li>
          <li className="breadcrumb-item">
            <Link href="/livres">Catalogue</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            {livre.titre}
          </li>
        </ol>
      </nav>

      <div className="card shadow-sm">
        <div className="card-body">
          <h1 className="card-title h2">{livre.titre}</h1>
          <h2 className="card-subtitle mb-3 text-body-secondary h5">
            {livre.auteur}
          </h2>
          <p className="card-text">{livre.resume}</p>
        </div>
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            <strong>Année :</strong> {livre.annee}
          </li>
          <li className="list-group-item">
            <strong>Catégorie :</strong> {livre.categorie}
          </li>
          <li className="list-group-item">
            <strong>Note :</strong> {livre.note} / 5
          </li>
          <li className="list-group-item">
            <strong>Statut :</strong>{" "}
            <span
              className={`badge ${
                livre.disponible ? "text-bg-success" : "text-bg-danger"
              }`}
            >
              {livre.disponible ? "Disponible" : "Emprunté"}
            </span>
          </li>
        </ul>
      </div>
    </main>
  );
}