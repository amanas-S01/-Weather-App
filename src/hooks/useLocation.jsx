import { useEffect, useState } from "react";

export default function GetLocation() {
    const [coord, setCoord] = useState({ latitude: 33.57, longitude: -7.59 })
    const [error, setError] = useState(null)
    useEffect(() => {
        if (!navigator.geolocation) {
            setError("geolocation is not supported by this browser")
            return
        }

        navigator.geolocation.getCurrentPosition((position) => {
            setCoord({
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
            })
        },
            () => { setError("Sorry , no position available") })

    }, [])
    return { coord, error }
}