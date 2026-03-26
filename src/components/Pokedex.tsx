import { useState } from "react";
import PokeCard from "./PokeCard";
import type { Pokemon } from "../types/pokemon";
import "./Pokedex.css";

export default function Pokedex() {
  const [nome, setNome] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [erro, setErro] = useState("");

  const buscarPokemon = async () => {
    if (!nome.trim()) return;

    setCarregando(true);
    setErro("");

    try {
      const resposta = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${nome.toLowerCase().trim()}`
      );
      if (!resposta.ok) throw new Error("Pokémon não encontrado");

      const dados: Pokemon = await resposta.json();
      const chave = dados.name.toLowerCase();

      setPokemons((lista) => {
        if (lista.some((p) => p.name.toLowerCase() === chave)) {
          return lista;
        }
        return [...lista, dados];
      });
    } catch {
      setErro("Pokémon não encontrado 😢");
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="pokedex">
      <div className="pokedex__inner">
        <h2 className="pokedex__title">🔎 Pokédex</h2>
        <p className="pokedex__subtitle">
          Busque vários Pokémon em sequência; cada resultado aparece em um card.
        </p>

        <div className="pokedex__search">
          <input
            className="pokedex__input"
            type="text"
            placeholder="Digite o nome do Pokémon"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && buscarPokemon()}
          />
          <button className="pokedex__button" type="button" onClick={buscarPokemon}>
            Buscar
          </button>
        </div>

        {carregando && <p className="pokedex__loading">Carregando...</p>}
        {erro && <p className="pokedex__error">{erro}</p>}

        {pokemons.length > 0 && (
          <ul className="pokedex__grid">
            {pokemons.map((p) => (
              <li key={p.name} className="pokedex__grid-item">
                <PokeCard pokemon={p} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
