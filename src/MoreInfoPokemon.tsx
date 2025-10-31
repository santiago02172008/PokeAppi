import React from "react"
import "./App.css"
import type { Pokemon } from "./App"
import { useNavigate } from "react-router-dom"

interface MoreInfoProps {
  pokemon: Pokemon
  onClose: () => void
}

export const MoreInfo: React.FC<MoreInfoProps> = ({ pokemon, onClose }) => {
  const navigate = useNavigate()

  return (
    <div className="more-info-card">
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>✕</button>
        <div className="info-card">
          <div className="header-info">
            <img
              src={pokemon.image}
              alt={pokemon.name}
              className="img-card"
              style={{
                filter: `drop-shadow(0 0 15px var(--type-${
                  pokemon.types[0].charAt(0).toUpperCase() + pokemon.types[0].slice(1)
                }))`,
              }}
            />
          </div>
          <div>
            <p className="id-card">#{String(pokemon.id).padStart(3, "0")}</p>
            <h2 className="name-card">{pokemon.name}</h2>
            <div className="types-card">
              {pokemon.types.map((t, i) => {
                const typeName = t.charAt(0).toUpperCase() + t.slice(1)
                return (
                  <span
                    key={i}
                    className="type-tag"
                    style={{
                      color: `var(--type-${typeName})`,
                      boxShadow: `0 0 8px var(--type-${typeName})`,
                      border: `2px solid var(--type-${typeName})`,
                    }}
                  >
                    {t}
                  </span>
                )
              })}
            </div>
            <p>{pokemon.description}</p>
          </div>
        </div>

        <div>
          <div className="Evolutions-card">
            <h3 className="Evolution-msg">Evolutions</h3>
          </div>
          {pokemon.evolutions.length > 1 && (
            <div className="evo-images">
              {pokemon.evolutions.map((id) => (
                <img
                  key={id}
                  src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`}
                  alt={`Evolution ${id}`}
                  className="evo-img"
                  onClick={() => navigate(`/${id}`)}
                />
              ))}
            </div>
          )}
        </div>
        <div className="modal-body">
          <div
            className="info-container"
            style={{
              boxShadow: `0 0 15px var(--type-${
                pokemon.types[0].charAt(0).toUpperCase() + pokemon.types[0].slice(1)
              })`,
            }}
          >
            <div className="info-box">
              <h3>Info</h3>
              <p>
                <strong>Weight:</strong> {pokemon.weight / 10} kg
              </p>
              <p>
                <strong>Height:</strong> {pokemon.height / 10} m
              </p>
              <p>
                <strong>Habitat:</strong> {pokemon.habitat}
              </p>

              <div className="abilities-box">
                <h3>Abilities</h3>
                <ul>
                  {pokemon.abilities.map((a, i) => (
                    <li key={i}>{a}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div
            className="stats-box"
            style={{
              boxShadow: `0 0 15px var(--type-${
                pokemon.types[0].charAt(0).toUpperCase() + pokemon.types[0].slice(1)
              })`,
            }}
          >
            <h3>Base Stats</h3>
            {pokemon.stats.map((s, i) => (
              <div key={i} className="stat">
                <span className="stat-name">{s.name}</span>
                <div className="stat-bar">
                  <div
                    className="stat-fill"
                    style={{
                      width: `${s.value}%`,
                      backgroundColor: `var(--type-${
                        pokemon.types[0].charAt(0).toUpperCase() + pokemon.types[0].slice(1)
                      })`,
                    }}
                  ></div>
                </div>
                <span className="stat-value">{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
