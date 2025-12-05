import React from "react"

export default function ArrayT(){

    const [catList, setCats] = React.useState([])

    function handleSubmit(event){
        // prevent page from refreshing
        event.preventDefault()

        const formData = new FormData(event.currentTarget)
        // const newCat = formData.get("cat-name")
        // setCats(prevCats=>[...prevCats,newCat])

        // const newCat = formData.map(catData=>formData.get(catData))  
        // console.log(newCat)
        event.currentTarget.reset()
    }

    function addCat(formData){
        
        console.log("adding cat")

        const catName=formData.get("cat-name")
        console.log(catName)

        const newCat = Object.fromEntries(formData)
        const checkItems = formData.getAll("checkItems")
        const allData = {...newCat,checkItems}
        console.log(newCat)
        // console.log(checkIs)
        console.log(allData)
    }
    return(
        <div className="ArrTutorial">
            {/* post method to not send data as http request link */}
            {/* <form onSubmit={handleSubmit} method="POST" className="add-cat-form"> */}

            <form action={addCat} className="add-cat-form">
                <label htmlFor="cat-name">Cat Name:</label>
                <input
                    type="text" id="cat-name" name="cat-name" placeholder="morgana" >
                </input>
                <br/>
                <label>Birth Date:
                    <input
                        type="text" name="cat-birth-date">
                    </input>
                </label>
                <input type="submit" value="Add a cat">
                </input>
                <br/>
                <label> Description:
                    <textarea placeholder="This is my description">
                    </textarea>
                </label>
                <br/>
                <fieldset>
                    <label>
                        <input type="radio" name="radioStatus" defaultChecked={true}></input>
                    </label>
                    <label>
                        <input type="radio" name="radioStatus"></input>
                    </label>
                    <label>
                        <input type="radio" name="radioStatus"></input>
                    </label>
                </fieldset>
                <fieldset>
                    <label>
                        <input type="checkbox" name="checkItems"  value="ck1" ></input>
                    </label>
                    <label>
                        <input type="checkbox" name="checkItems" value="ck2"></input>
                    </label>
                    <label>
                        <input type="checkbox" name="checkItems" value="ck3"></input>
                    </label>
                </fieldset>
                <label>
                    <select id="opts" name="options" default="defaultOp">
                        <option value="" disabled>--Chosose a op --</option>
                        <option value="op1">Op1</option>
                        <option value="op2">Op2</option>
                    </select>
                </label>

            </form>
            {/* <form action="/api/server-code.php" method="GET" id="myform">

            </form> */}
        </div>
    )

}