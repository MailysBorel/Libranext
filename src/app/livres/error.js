"use client";

export default function Error({ error, reset }) {
  return (
    <div className="container py-4">
      <div className="alert alert-danger" role="alert">
        <h4 className="alert-heading">Une erreur est survenue</h4>
        <p>{error.message}</p>
        <button className="btn btn-outline-danger" onClick={() => reset()}>
          Réessayer
        </button>
      </div>
    </div>
  );
}