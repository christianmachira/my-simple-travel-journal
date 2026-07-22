import earthImage from "../assets/earth.png"

export default function Header(){
    return(
        <header>
            <img src={earthImage} alt="globe icon"/>
            <h1>My Travel Journal</h1>
        </header>
    )
}