import { useState } from "react"
import { useNavigate } from "react-router"

export default function SearchBar() {
    const [query, setQuery] = useState("")
    const [results, setResults] = useState([])
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (query.trim().length < 2) return

        try {
            setLoading(true)
            setError("")
            const res = await fetch(
                `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query.trim())}&count=5&language=en`
            )
            if (!res.ok) throw new Error("Search failed")
            const data = await res.json()
            const found = data.results ?? []
            setResults(found)
            if (found.length === 0) setError("No place found")
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    const choose = (place) => {
        const params = new URLSearchParams({
            name: place.name,
            lat: place.latitude,
            lon: place.longitude,
        })
        navigate(`/?${params}`)       // redirect to the home page of that city
        setResults([])
        setQuery("")
    }

    return (
        <div className="cherchBar">
            <form onSubmit={handleSubmit}>
                <input
                    className="cherchInput"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search a city..."
                />
            </form>

            {loading && <p>Searching...</p>}
            {error && <p>{error}</p>}

            {results.length > 0 && (
                <ul>
                    {results.map((p) => (
                        <li key={p.id}>
                            <button onClick={() => choose(p)}>
                                {p.name}{p.admin1 ? `, ${p.admin1}` : ""}, {p.country}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}