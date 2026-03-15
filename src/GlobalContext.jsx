import {createContext, useContext, useState, useEffect} from "react"

const AppContext = createContext()
export const useGlobalContext = () => useContext(AppContext)

const GlobalContext = ({children}) => {
const [inputValue, setInputValue] = useState('a')
const [drinkData, setDrinkData] = useState([])
const [drink , setDrink] = useState(null)

  return (
    <AppContext.Provider value={{inputValue, setInputValue, drinkData, setDrinkData, setDrink, drink}}>{children}</AppContext.Provider>
  )
}

export default GlobalContext