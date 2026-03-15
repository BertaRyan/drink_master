import {useState, useEffect} from 'react'
import { useGlobalContext } from '../GlobalContext'
import { Form, useNavigation, useNavigate, redirect } from 'react-router-dom'
import { toast, Flip } from 'react-toastify'
import  axios  from 'axios'


export const action = async ({ request }) => {
  const formData = await request.formData()
  const data = Object.fromEntries(formData)
  console.log( request)
  const response = await axios.post("https://www.course-api.com/cocktails-newsletter", data)
  toast.success("You are now subscribed!",{
    position:"top-center",
     autoClose:1500, theme:"dark",
     transition: Flip,
  })

  setTimeout(() => { 
 
  
  }, 5000)
  return redirect('/')
}

const NewsLetter = () => {
const {drink} = useGlobalContext()
const navigation = useNavigation()
   const [formInputs, setFormInputs] = useState({name: "", lastName: "", email: ""})
  const [drinkItem, setDrinkItem] = useState()

  const handleChange = (e) => {
    console.log(e.target.name, name)
    if(e.target.id === "name"){
      setFormInputs({...formInputs, name: e.target.value })
    } else if(e.target.id === "lastName"){
      setFormInputs({ ...formInputs, lastName: e.target.value })
    }else{
      setFormInputs({...formInputs, email: e.target.value})
    }
  }

    useEffect(() => {
      const item = JSON.parse(localStorage.getItem('drink'))
      setDrinkItem(item)
    }, [])

  useEffect(() => {
   if(navigation.state === "idle"){
     setFormInputs({ name: "", lastName: "", email: "" })
   }
  }, [navigation.state])

    console.log(navigation.state)

  return (
    <div className="newsletter-container">
      <div className="newsletter-img">
        <img src={drinkItem?.strDrinkThumb} alt={drinkItem?.strDrink} />
      </div>
      <div className="newsletter-form">
        <h3>Join Our Newsletter!</h3>
        <p>Stay up to date with all of our most popular 
          we send the best so you can stay up to date with the latest tastes!</p>
        <Form className="newsletter" method='POST'>
          <div className="form-body">
            <div className="input-container">
              <label htmlFor="name">Name</label>
              <input name="name" id='name'  onChange={handleChange}  type="text" value={formInputs.name} required />
            </div>
            <div className="input-container">
              <label htmlFor="lastName">Last Name</label>
              <input name="lastName" id="lastName" onChange={handleChange}   type="text" value={formInputs.lastName} required />
            </div>
            <div className="input-container">
              <label htmlFor="email">E-mail</label>
              <input name="email" id="email" onChange={handleChange}   type="email" value={formInputs.email} required />
            </div>
          </div>
         
          {navigation.state === "submitting" ? <div className="loading" style={{marginTop: "30px"}}></div> :<button type="submit">Submit</button>}
        </Form>
      </div> 
    </div>
  )
}

export default NewsLetter