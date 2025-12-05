import CatEntry from "./CatEntry"
// import morgana from "/src/assets/morgana.jpeg"
// import margot from "/src/assets/margot.jpeg"
// import minerva from "/src/assets/minerva.jpeg"
// import simba from "/src/assets/simba.jpeg"
import ArrayT from "./ArrayT"
import cats from "/src/cats.js"
import { useState } from "react"


export default function MainContent(){

    
    const catsData = cats.map( cat => {return <CatEntry {...cat}/>})
    
    const [hideForms,setHideForms] = useState(false)
    function toggleForms(){
        setHideForms(forms=>!forms)
    }
    console.log(hideForms)
    return(
        <main>

            <h1>Meet my cats</h1>
            <div className="cats">
                {catsData}

                {/* <CatEntry 
                    catName="Morgana"
                    img={{src:morgana,
                        alt:"Morgana Photo"
                    }}
                    birthDate=""
                />
                <CatEntry 
                    catName="Margot"
                    img={{src:margot,
                        alt:"Margot Photo"
                    }}
                    birthDate=""
                />
                <CatEntry 
                    catName="Minerva"
                    img={{src:minerva,
                        alt:"Minerva Photo"
                    }}
                    birthDate=""
                />
                <CatEntry 
                    catName="Simba"
                    img={{src:simba,
                        alt:"Simba Photo"
                    }}
                    birthDate=""
                /> */}
            </div>
            <button onClick={toggleForms} aria-pressed={hideForms}>
                {hideForms ? "Hide" : "Show"} Forms
            </button>

            {/* {hideForms && <ArrayT/>} */}
            {hideForms ? <ArrayT/> : null}
            {/* <ArrayT/> */}
            {/* {if(hideForms ){{<ArrayT/>}} } */}
        </main>
    )
}