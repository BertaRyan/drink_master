import {useEffect} from "react"
import { useGlobalContext } from '../GlobalContext'
import {Link, useNavigate} from "react-router-dom"
import {randomColor, getData} from "../utils"
import {useQuery} from "@tanstack/react-query"

const Landing = () => {
   
    const {inputValue, drinkData, setInputValue,  setDrinkData, setDrink, drink } = useGlobalContext()

    const navigate = useNavigate()

    
    const response = useQuery({
        queryKey: ["drinks", inputValue],
        queryFn : () =>  {
           return getData(inputValue,setDrinkData, setDrink)
        },
    })


    const handleSubmit = () => {

    }

    const handleClick = (item) => {
        console.log(item, "Handleclick")
        setDrink(item)
        localStorage.setItem('drink', JSON.stringify(item))
        navigate(`/cocktail/${item.idDrink}`)
    }
   

    const Gallery = () => {
       
        return <div className="drink-container">
            {drinkData.length < 1 ? <h2>There isnt any drinks with that name</h2> : drinkData.map((drink) =>{
                const { strDrinkThumb, idDrink, strDrink, strAlcoholic, strTags} = drink
                const tags = strTags?.split(",")
                if(strAlcoholic === "Alcoholic"){
                    return <Link className="drink" key={idDrink} onClick={() => handleClick(drink)} ><div>
                        <img src={strDrinkThumb} alt={strDrinkThumb} />
                        
                        <div>
                            <div className="banner"><p>Alcoholic</p></div>
                            <h3 style={{ fontSize: "30px", textAlign: "center" }}>{strDrink}</h3>
                            <div className="drink-footer">
                                {tags?.map((tag) => {
                                    
                                  return  <span style={{ marginRight: "15px", background: randomColor(), padding: "5px 10px", borderRadius: "30px" }}>{tag}</span>})}
                            </div>
                        </div>
                    </div>
                    </Link>
                }
                
                return <Link className="drink" key={idDrink} onClick={() => handleClick(drink)}><div>
                    <img src={strDrinkThumb} alt={strDrinkThumb} />
                    <div>
                        <h3 style={{fontSize:"30px", textAlign:"center"}}>{strDrink}</h3>
                        <div className="drink-footer">
                            {tags?.map((tag) => {

                               return <span style={{ marginRight: "15px", background: randomColor(), padding: "5px 10px", borderRadius: "30px" }}>{tag}</span>
                            })}
                        </div>
                    </div>
                </div>
                </Link>  
            }) }
        </div>
    }


  
   

  return (
    <div>
    <form className='cocktail-form' onSubmit={handleSubmit}>
        <input type="text" onChange={(e) => setInputValue(e.target.value)} value={inputValue} placeholder="Find your drink. . ." />
        <button className="cocktail-btn" type="submit" onClick={handleSubmit}>Search</button>
    </form>
    <Gallery />
    </div>
    
  )
}

export default Landing