import starFilled from "/src/assets/star-filled.png"
import starEmpty from "/src/assets/star-empty.png"

export default function Star(props) {

    console.log(props.isFav)
    return(
        // <h1>Hello</h1>
        <button 
            onClick={props.handleClick}
            aria-pressed={props.isFav}
            aria-label=""
            className="favButton"
        >
            <img
                src={props.isFav ? starFilled : starEmpty}
                // alt=`${props.isFav ? "Filled" : "Empty"} star icon`
                className="favorite"
            >
            </img>
        </button>
    )
}