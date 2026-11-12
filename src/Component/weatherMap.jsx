export default function WeatherMap(longitude, latitude, layer = "radar") {
    if (latitude == null || longitude == null){
        return <p>Waiting for position ...</p>
    }
    const src = `https://weatherscope.com/embed/map?lat=${latitude}&lon=${longitude}&zoom=5.21&layer=${layer}&timeline=0`
    return (
        <iframe
            title="weather map"
            src={src}
            loading="lazy"
            allow="geolocation"
            style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                border: 0,
            }}
            allowFullScreen />

    )

}