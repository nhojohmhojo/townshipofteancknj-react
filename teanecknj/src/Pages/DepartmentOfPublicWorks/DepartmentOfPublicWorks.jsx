import "./department_of_public_works.css"

function DepartmentOfPublicWorks() {

  return (
    <main className="department_of_public_works">
        <h1>Department of Public Works</h1>
        <h2>Director of Public Works</h2>
        <address className="contact">
            Phone: (201) 837-1600 Ext. 1727<br />
            Recycling Information: (201) 837-1600 Ext. 1946<br />
            <br />
            Email Public Works:
                <form>
                    <label for="name">First Name: </label>
                    <input type="text" />
                    <label for="name">Last Name: </label>
                    <input type="text" />
                    <label for="Email">Email Address: </label>
                    <input type="email" />
                    <label for="phone">Phone: </label>
                    <input type="phone" />
                    <label for="address">Address: </label>
                    <input type="address" />
                    <label for="city">City: </label>
                    <input type="city" />
                    <label for="text">How can the Public Works Department assist you?</label>
                    <textarea name="message" id="message" cols="30" rows="10" placeholder=" Message here..."></textarea>
                    <button type="reset" className="submit-btn">SUBMIT</button>
                </form>
                </address>
                <address className="hours">
                    <h3>Hours</h3>
                    Department of Public Works Yard : Monday - Friday: 7:00 a.m. to 3:00 p.m.
                    <br />
                    Municipal Building Office: Monday - Friday: 8:00 a.m. to 5:15 p.m.
                    <br />
                    The Recycling Depot is open Friday - Sunday from 7:00 a.m. to 2:45 p.m.
                    <p className="closed">The Recycling Depot Closed Monday through Thursday and Holidays</p>
                </address>
                <address className="location">
                    <h3>Address</h3>
                    Public Works Yard & Recycling Depot<br />
                    1600 River Road
                    <br />
                    Teaneck, NJ 07666
                </address>
                <p>&emsp;The Public Works Department or DPW is responsible for maintenance of public areas and
                    facilities of the Township. The DPW endeavors to retain the communities’ cleanliness, safety and aesthetic appearance through
                    execution of proactive and preventative maintenance programs and is responsible for recycling collection,
                    maintaining The Township of Teaneck buildings, all Township owned vehicles, parks, roadways, sanitary sewer
                    and storm sewer systems, along other Township properties.</p>
                <div className="recycling_container">
                    <video src="/src/assets/videos/recycling.mp4"
                        autoplay 
                        controls 
                        loop>
                    </video>
                </div>
                <iframe style={{border: 0}}
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3015.1900413499025!2d-74.02770358437385!3d40.91157883331823!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2f083754c81b7%3A0xeb5a823bf0ff7522!2sTeaneck%20Recycling%20Center!5e0!3m2!1sen!2sus!4v1645605073435!5m2!1sen!2sus"
                    allowFullScreen='' 
                    loading="lazy"
                    title="map">
                </iframe>
            </main>
  )
}

export default DepartmentOfPublicWorks;
