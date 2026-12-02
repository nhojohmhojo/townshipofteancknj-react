import "./news_letter.css"

function NewsLetter() {

  return (
    <main className="news-letter">
            <h1>Newsletter Signup</h1>
            <div className="newsletter-container">
                <form className="newsletter-sign-up-form">
                    <fieldset>
                        <label htmlFor="name">First Name: </label>
                        <input type="text"/>
                        <label htmlFor="name">Last Name: </label>
                        <input type="text"/>
                        <label htmlFor="phone"> Phone Number</label>
                        <input type="phone"/>
                        <label htmlFor="address">Address Line 1: </label>
                        <input type="address"/>
                        <label htmlFor="address">Address Line 2: </label>
                        <input type="address"/>
                        <label htmlFor="city">City: </label>
                        <input type="city"/>
                        <label htmlFor="state">State: </label>
                        <input type="state"/>
                        <label htmlFor="zip">Postal / Zip Code: </label>
                        <input type="zip"/>

                        <h2 className="Email-Newsletter-Topics-header">Email Newsletter Topics: </h2>
                        <fieldset className="email_newsletter_topic_options-form">
                            <label htmlFor="Board of Adjustments"><input type="checkbox" name="Board of Adjustments"/>Board of Adjustments</label>
                            <label htmlFor="Council Meeting Minutes"><input type="checkbox" name="Council Meeting Minutes"/>Council Meeting Minutes</label>
                            <label htmlFor="Environmental Commission"><input type="checkbox" name="Environmental Commission"/>Environmental Commission</label>
                            <label htmlFor="Garage Sale Participants"><input type="checkbox" name="Garage Sale Participants"/>Garage Sale Participants</label>
                            <label htmlFor="HR Current Events"><input type="checkbox" name="HR Current Events"/>HR Current Events</label>
                            <label htmlFor="Important Notices"><input type="checkbox" name="Important Notices"/>Important Notices</label>
                            <label htmlFor="Planning Board Agendas"><input type="checkbox" name="Planning Board Agendas"/>Planning Board Agendas</label>
                            <label htmlFor="Public Emergencies"><input type="checkbox" name="Public Emergencies"/>Public Emergencies</label>
                            <label htmlFor=" Recreation Calendar"><input type="checkbox" name=" Recreation Calendar"/>Recreation Calendar</label>
                            <label htmlFor="Teaneck Events"><input type="checkbox" name="Teaneck Events"/>Teaneck Events</label>
                            <label htmlFor=" Teaneck News"><input type="checkbox" name=" Teaneck News"/>Teaneck News</label>
                            <label htmlFor="Township Agenda"><input type="checkbox" name="Township Agenda"/>Township Agenda</label>
                        </fieldset>
                        <button className="sign-up-btn" type="reset">Sign Up For Email Newsletters</button>
                    </fieldset>
                </form>
            </div>
        </main>
  )
}

export default NewsLetter;
