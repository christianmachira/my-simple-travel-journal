import locationIcon from "../assets/location.png"

export default function Entry (props) {
    return(
        <article className = "journal-entry">
            <div className = "main-image-container">
                <img
                    className="main-image" 
                    src={props.img.src}
                    alt={props.img.alt}
                />
            </div>
            <div className = "info-container">
                <img 
                    className="marker"
                    src={locationIcon}
                    alt="location icon"
                />
                <span className = "country">{props.country}</span>
                <a href={props.googleMapsLink} target="_blank" rel="noreferrer">View it on Google Maps</a>
                <h1 className="entry-title">{props.title}</h1>
                <p className="trip-dates">{props.dates}</p>
                <p className="entry-text">{props.text}</p>
            </div>
        </article>
    )
}