import axios from 'axios'

export const randomColor = () => {
    const r = Math.floor(Math.random() * (255 - 150 + 1)) + 100
    const g = Math.floor(Math.random() * (255 - 150 + 1)) + 100
    const b = Math.floor(Math.random() * (255 - 150 + 1)) + 100
    const randomColor = `rgb(${r}, ${g}, ${b})`
    return randomColor;
}

    export const getData = async (inputVal, setData, setSingleDrink) => {
        
            const { data } = await axios(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${inputVal}`)
        setData(Array.isArray(data.drinks) ? data.drinks : [])
        const randomDrink = data.drinks[Math.floor(Math.random() * data.drinks.length)]
        setSingleDrink(randomDrink)
        // localStorage.setItem('drink', JSON.stringify(randomDrink))
         return data
    }

    export const postForm = async (data) => {
        console.log(data, "UTILITIES FILE")
        try {
            const data = await axios.post('https://www.course-api.com/cocktails-newsletter', data)
        } catch (error) {
            console.log(error)
        }
    }