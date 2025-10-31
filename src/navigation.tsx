 import { useNavigate, useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import { MoreInfo } from "./MoreInfoPokemon"

 export function Wrapper() {
  const navigate = useNavigate()
  const { id } = useParams()
  const [pokemon, setPokemon] = useState<any>(null)

  useEffect(() => {
    const fetchPokemon = async () => {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
      const details = await res.json()
      const speciesRes = await fetch(details.species.url)
      const species = await speciesRes.json()
      const evoRes = await fetch(species.evolution_chain.url)
      const evoData = await evoRes.json()

      const descriptionEntry = species.flavor_text_entries.find(
        (entry: any) => entry.language.name === "en"
      )
      const description = descriptionEntry
        ? descriptionEntry.flavor_text.replace(/\f/g, " ")
        : "No description available"

      const habitat = species.habitat?.name ?? "Unknown"
      const evolutions = extractEvolutionIds(evoData.chain)

      setPokemon({
        id: details.id,
        name: details.name,
        image: details.sprites.other["official-artwork"].front_default,
        types: details.types.map((t: any) => t.type.name),
        height: details.height,
        weight: details.weight,
        abilities: details.abilities.map((a: any) => a.ability.name),
        stats: details.stats.map((s: any) => ({
          name: s.stat.name,
          value: s.base_stat,
        })),
        description,
        habitat,
        evolutions,
      })
    }
    fetchPokemon()
  }, [id])

  
  const extractEvolutionIds = (chain: any): number[] => {
    const ids: number[] = []
    const getIdFromUrl = (url: string) => {
      const match = url.match(/\/(\d+)\/$/)
      return match ? parseInt(match[1]) : null
    }
    const traverse = (node: any) => {
      const id = getIdFromUrl(node.species.url)
      if (id) ids.push(id)
      node.evolves_to.forEach((evo: any) => traverse(evo))
    }
    traverse(chain)
    return ids
  }

  if (!pokemon) return null

  return <MoreInfo pokemon={pokemon} onClose={() => navigate("/")} />
}
