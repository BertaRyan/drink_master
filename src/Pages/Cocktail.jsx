import {useEffect, useState} from "react"
import { useParams } from "react-router-dom"
import { useGlobalContext } from "../GlobalContext"
import badge from "../assets/badge.webp"
import {randomColor} from "../utils"
import { useQuery } from "@tanstack/react-query"


const Cocktail = () => {
   

  const {drinkData} = useGlobalContext()
  const {cocktailId} = useParams()
  let drink = drinkData.find((item) => {
    return item.idDrink === cocktailId
  })

  const [drinkItem, setDrinkItem] = useState(drink ? drink : undefined)

  const { strIngredient1, strIngredient2, strIngredient3, strIngredient4, strIngredient5, strIngredient6, strIngredient7,
     strInstructions, strMeasure1, strMeasure2, strMeasure3, strMeasure4, strMeasure5, strMeasure6, strMeasure7 } = drink ?? drinkItem ?? {}
  
    if(!drink){
      drink = drinkItem
    }

   useEffect(() => {
    const item = JSON.parse(localStorage.getItem('drink'))
    console.log(item, drink)
    setDrinkItem(item)
   },[])

  const ingredients = [{ ing: strIngredient1, measure: strMeasure1 },
    { ing: strIngredient2, measure: strMeasure2 },
    { ing: strIngredient3, measure: strMeasure3 },
    { ing: strIngredient4, measure: strMeasure4 },
    { ing: strIngredient5, measure: strMeasure5 },
    { ing: strIngredient6, measure: strMeasure6 },
    { ing: strIngredient7, measure: strMeasure7 }
  ]
  const drinkTags = drink?.strTags ? drink.strTags.split(",") : []



  return ( 
     drink && <div className="cocktail-template-container">
      <div className="cocktail-body">
        <div className="main">
          <img className="drink-image" src={drink?.strDrinkThumb} alt={drink?.strDrink} />
          {drink?.strAlcoholic === "Alcoholic" ? <img className="badge" src={badge} alt="This drink is alcholic" /> : ""}
        </div>
        <div className="aside">
          <div className="aside-text">
          <h1>{drink?.strDrink}</h1>
          <p>Catagory: {drink?.strCategory}</p>
          <p>Most commonly served in a {drink?.strGlass}</p>
          <div className></div>
          <h4>{drinkTags.length > 0 ? "Tags:" : ""} {drinkTags.length > 0 ? drinkTags?.map((tag)=> <span style={{marginRight:"15px", background:randomColor(), padding:"5px 10px", borderRadius:"30px", fontSize:"18px"}}>{tag}</span>) : "This Drink Doesn't have any tags"}</h4>
          </div>
        </div>
      </div>
      <div className="cocktail-description">
          <h4>Ingredients:</h4>
          <div className="ingredient-container">
            {ingredients?.map((ing) => {
              
              if(ing.ing === null || ing.measure === null){
                return
              }
              return <div className="ingredient">
                <div className="measure"><p>{ing?.measure} of</p></div>
                <hr />
                <p>{ing?.ing}</p>
              </div>
            })}
          </div>
          <h4>How To Make:</h4>
          <div className="description-container">
          <p style={{marginTop:"15px", marginLeft:"100px", fontSize:"20px"}}>{strInstructions}</p>
          </div>
        </div>
        </div> 
  )
}

export default Cocktail