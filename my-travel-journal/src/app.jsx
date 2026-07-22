import Header from "./Components/Header"
import Entry from "./Components/Entry"
import data from "./data"


export default function App(){
    const entryElements = data.map((entry)=>{
        return(
            <Entry 
                key={entry.id}
                {...entry}//desctructured entry or alternatively write entry={entry} but you have to change the references in the Entry component to include {props.entry.dataItem}
            />
        )
    })

    return(
        <>
            <Header/>
            <main className ="main-container">
            {entryElements}
            </main>
        </>
    )
}