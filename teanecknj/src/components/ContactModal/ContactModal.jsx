import "./contact_modal.css"

function ContactModal({setOpenModal}) {

  return (
    <div className={"modal-bg"}>
            <div className="modal">
                <h2>Contact Us</h2>
                <label htmlFor="name">First Name: </label>
                <input type="name"/>
                <label htmlFor="name">Last Name: </label>
                <input type="name"/>
                <label htmlFor="email">Email Address: </label>
                <input type="email"/>
                <label htmlFor="textarea" className="message">
                    Please let us know about any issues or feedback about the web
                    site:</label>
                <textarea name="message" id="message" cols="30" rows="10" placeholder=" Message here..."></textarea>
                <button className="send-btn" type="reset">SEND</button>
                <span className="modal-close" onClick={() => setOpenModal(false)}>
                    &times;
                </span>
            </div>
        </div>
  )
}

export default ContactModal;
