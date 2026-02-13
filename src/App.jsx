import './App.css'
import { Contact } from './components/Contact.jsx';
import ContactData from './ContactData.js';


function App() {

    const contactElements = ContactData.map( (contact) => {
        return <Contact 
            img = {contact.img}
            phone = {contact.phone}
            email = {contact.email}
            name = {contact.name}
        />
    })

  return (
      <>
        
        <div className="contacts">
            {contactElements}
        </div>

      </>
  )
}

export default App
