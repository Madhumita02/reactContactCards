import './css/Contact.css';
import phoneLogo from '../assets/images/phone-call.png';
import emailLogo from '../assets/images/email.png';

export function Contact(props) {
    return(
        <>
            <article className="contact-card">
                <img 
                    src={props.img}
                    alt="Photo of Mr. Whiskerson"
                />
                <h3>{props.name}</h3>
                <div className="info-group">
                    <img 
                        src={phoneLogo} 
                        alt="phone icon" 
                    />
                    <p>{props.phone}</p>
                </div>
                <div className="info-group">
                    <img 
                        src={emailLogo} 
                        alt="mail icon"
                    />
                    <p>{props.email}</p>
                </div>
            </article>
        </>
    )
}