
import React from "react"
import starFilled from "/src/assets/star-filled.png"
import starEmpty from "/src/assets/star-empty.png"
import Star from "./Star.jsx"

export  default function CatEntry(props) {
    console.log(props.img)
    function mouseOver(){
        console.log("mouse over")
    }

    const [likes,setLikes] = React.useState(props.likes ? props.likes : 0)

    
    function curtir(){
        setLikes(prevLikes=>prevLikes+1)
        console.log(likes)
    }

    const [fav,isFav] = React.useState(false)
  
    let starIcon = fav ? starFilled : starEmpty
    function toggleFav(){
            // console.log("ToggleFav")
            // // fav => !fav
            // // fav ? starIcon = starFilled
        isFav(prevFav=>!prevFav)
    }
    // const iFav = true
    console.log(fav)
    return(
        <article className="cat-Card">
            <img src={props.img.src} alt={props.img.alt} onMouseOver={mouseOver}></img>
            {/* <button 
                    onClick={toggleFav}
                    aria-pressed={fav}
                    aria-label=""
                    className="favButton"
                >
                    <img
                        src={starIcon}
                        alt="empty star icon"
                        className="favorite"
                    >
                    </img>
            </button> */}
            <Star isFav={fav} handleClick={toggleFav}/>
            <h3> {props.catName}</h3>
            <div className="info-group">
                {props.birthDate && <p>{props.birthDate}</p>}
                <p style={{display: props.setup ? "block" : "none"}}>{props.birthDate}</p>
                {/* {props.likes && <button onClick={curtir} className="likesButton">&hearts;{likes}</button>} */}
                { <button onClick={curtir} className="likesButton">&hearts;{likes}</button>}



            </div>
        </article>
    )
}