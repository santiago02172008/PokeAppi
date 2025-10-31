import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import "./App.css"
import useSWR from "swr"

export interface Pokemon {
  id: number
  name: string
  height: number
  weight: number
  types: string[]
  image: string
  abilities: string[]
  stats: { name: string; value: number }[]
  description: string
  habitat: string
  evolutions: number[]
}

export const App = () => {
  const [filter, setFilter] = useState("all")
  const navigate = useNavigate()
  const URL = "https://pokeapi.co/api/v2/pokemon?limit=300&offset=0"

  const fetchPokemons = async () => {
    const res = await fetch(URL)
    const data = await res.json()

    const allDetails = await Promise.all(
      data.results.map(async (poke: { name: string; url: string }) => {
        const res = await fetch(poke.url)
        const details = await res.json()
        const speciesRes = await fetch(details.species.url)
        const species = await speciesRes.json()
        const descriptionEntry = species.flavor_text_entries.find(
          (entry: any) => entry.language.name === "en"
        )
        const description = descriptionEntry
          ? descriptionEntry.flavor_text.replace(/\f/g, " ")
          : "No description available"
        const habitat = species.habitat ? species.habitat.name : "Unknown"
        return {
          id: details.id,
          name: details.name,
          height: details.height,
          weight: details.weight,
          types: details.types.map((t: { type: { name: string } }) => t.type.name),
          image: details.sprites.other["official-artwork"].front_default,
          abilities: details.abilities.map(
            (a: { ability: { name: string } }) => a.ability.name
          ),
          stats: details.stats.map(
            (s: { stat: { name: string }; base_stat: number }) => ({
              name: s.stat.name,
              value: s.base_stat,
            })
          ),
          description,
          habitat,
        }
      })
    )
    return allDetails
  }

  const { data: pokemons, isLoading } = useSWR("/pokemons", fetchPokemons)

  useEffect(() => {
    fetchPokemons()
  }, [])

  if (isLoading) return null

  const filteredPokemons =
    filter === "all"
      ? pokemons
      : pokemons?.filter((p) =>
          p.types.some(
            (type: string) => type.toLowerCase() === filter.toLowerCase()
          )
        )

  const pokemonTypes = [
    "all", "normal", "fire", "water", "grass", "electric",
    "ice", "fighting", "poison", "ground", "flying", "psychic",
    "bug", "rock", "ghost", "dark", "dragon", "steel", "fairy",
  ]

  const TypeButton = ({ type }: { type: string }) => {
    const typeName =
      type === "all" ? "Ver Todos" : type.charAt(0).toUpperCase() + type.slice(1)
    const shadowColor =
      type === "all" ? "white" : `var(--type-${typeName})`

    return (
      <button
        className={`btn-header ${filter === type ? "active" : ""}`}
        style={{
          backgroundColor: "var(--color-background)",
          boxShadow: `0 0 8px ${shadowColor}`,
          color: "var(--color-letters)",
        }}
        onClick={() => setFilter(type)}
      >
        {typeName}
      </button>
    )
  }

  return (
    <>
      <header className="app-header">
        <img
          src="https://logos-world.net/wp-content/uploads/2020/05/Pokemon-Logo.png"
          alt="Pokédex Logo"
          className="app-logo"
        />
      </header>

      <div className="header-buttons">
        {pokemonTypes.map((type) => (
          <TypeButton key={type} type={type} />
        ))}
      </div>

      <div className="cards-container">
        {filteredPokemons?.map((p) => {
          const mainType = p.types[0]
          const boxShadowColor = `var(--type-${
            mainType.charAt(0).toUpperCase() + mainType.slice(1)
          })`
          return (
            <div
              className="cards"
              key={p.id}
              onClick={() => navigate(`/${p.id}`)}
              style={{
                boxShadow: `0 4px 10px ${boxShadowColor}`,
                cursor: "pointer",
              }}
            >
              <div className="pokemons-id">
                <h1 className="id-pokemon">#{String(p.id).padStart(3, "0")}</h1>
              </div>
              <div className="pokemons-info">
                <div className="background-circle"></div>
                <div className="pokemons-img">
                  <img src={p.image} className="img-pokemon" />
                </div>
                <div className="pokemons-names">
                  <p className="name-pokemon">{p.name}</p>
                </div>
                <div className="pokemons-stats">
                  <p className="weight-pokemon">{p.weight / 10} kg</p>
                  <p className="height-pokemon">{p.height / 10} m</p>
                </div>
                <div className="pokemons-types">
                  {p.types.map((t: string, i: number) => (
                    <span key={i} className="type-pokemon">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}
