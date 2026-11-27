import { NextResponse } from "next/server";
import livres from "@/data/livres.json";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const categorie = searchParams.get("categorie");

  // Simulation d'un délai réseau (à retirer avant le rendu final)
  await new Promise((resolve) => setTimeout(resolve, 800));

  const resultat = categorie
    ? livres.filter((livre) => livre.categorie === categorie)
    : livres;

  return NextResponse.json(resultat);
}