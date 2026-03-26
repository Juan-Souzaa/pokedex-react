import { useEffect, useState } from "react";
import type { Pokemon } from "../types/pokemon";
import "./PokeCard.css";

const FAVORITES_STORAGE_KEY = "pokedex-favorites";

function readFavoriteNames(): string[] {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function formatDisplayName(name: string) {
  return name.charAt(0).toUpperCase() + name.slice(1);
}

type PokeCardProps = {
  pokemon: Pokemon;
};

export default function PokeCard({ pokemon }: PokeCardProps) {
  const [favorito, setFavorito] = useState(() =>
    readFavoriteNames().includes(pokemon.name.toLowerCase())
  );

  useEffect(() => {
    const displayName = formatDisplayName(pokemon.name);
    console.log(`Pokémon ${displayName} carregado com sucesso!`);
  }, [pokemon]);

  useEffect(() => {
    const names = readFavoriteNames();
    const key = pokemon.name.toLowerCase();
    const next = new Set(names.map((n) => n.toLowerCase()));
    if (favorito) next.add(key);
    else next.delete(key);
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify([...next]));
  }, [favorito, pokemon.name]);

  const alternarFavorito = () => setFavorito((f) => !f);

  return (
    <article className="poke-card">
      <button
        type="button"
        className={`poke-card__fav-btn ${favorito ? "poke-card__fav-btn--active" : ""}`}
        onClick={alternarFavorito}
        aria-pressed={favorito}
        aria-label={favorito ? "Remover dos favoritos" : "Adicionar aos favoritos"}
      >
        {favorito ? "★" : "☆"}
      </button>

      {pokemon.sprites.front_default && (
        <div className="poke-card__image-wrap">
          <img
            src={pokemon.sprites.front_default}
            alt={pokemon.name}
            className="poke-card__image"
          />
        </div>
      )}

      <h3 className="poke-card__name">
        {favorito && (
          <span className="poke-card__star" aria-hidden="true">
            ⭐{" "}
          </span>
        )}
        {formatDisplayName(pokemon.name)}
      </h3>

      <div className="poke-card__types-row">
        {pokemon.types.map((t) => (
          <span key={t.type.name} className="poke-card__type-pill">
            {t.type.name}
          </span>
        ))}
      </div>

      <dl className="poke-card__stats">
        <div className="poke-card__stat">
          <dt>Peso</dt>
          <dd>{pokemon.weight / 10} kg</dd>
        </div>
        <div className="poke-card__stat">
          <dt>Altura</dt>
          <dd>{pokemon.height * 10} cm</dd>
        </div>
      </dl>
    </article>
  );
}
