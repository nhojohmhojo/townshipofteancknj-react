import "./public_schools.css";
import VideoCarousel from "../../components/VideoCarousel/VideoCarousel";

function PublicSchools() {
  return (
    <main className="public-schools">
      <h1>Public Schools</h1>
      <VideoCarousel />
      <table>
        <thead>
          <tr>
            <th>School</th>
            <th>Address</th>
            <th>Telephone</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><a href="https://goo.gl/maps/iEErbqAGUve78uQBA" target="_blank" rel="noreferrer">Bryant Elementary School</a></td>
            <td><a href="https://goo.gl/maps/iEErbqAGUve78uQBA" target="_blank" rel="noreferrer">1 Tryon Avenue</a></td>
            <td>(201) 833-5545</td>
          </tr>
          <tr>
              <td><a href="https://goo.gl/maps/KnrUqcSRyz377w3fA" target="_blank" rel="noreferrer">Hawthorne Elementary School</a></td>
              <td><a href="https://goo.gl/maps/KnrUqcSRyz377w3fA" target="_blank" rel="noreferrer">201 Fycke Lane</a></td>
              <td>(201) 833-5543</td>
          </tr>
          <tr>
            <td><a href="https://goo.gl/maps/HVcGrHx7nHoGQ7vQ6" target="_blank" rel="noreferrer">Lowell Elementary School</a></td>
            <td><a href="https://goo.gl/maps/HVcGrHx7nHoGQ7vQ6" target="_blank" rel="noreferrer">1025 Lincoln Place</a></td>
            <td>(201) 833-5553</td>
          </tr>
          <tr>
            <td><a href="https://goo.gl/maps/5MLVyYpsCSm7JNf89" target="_blank" rel="noreferrer">Whittier Elementary School</a></td>
            <td><a href="https://goo.gl/maps/5MLVyYpsCSm7JNf89" target="_blank" rel="noreferrer">491 West Englewood Avenue</a></td>
            <td>(201) 833-5538</td>
          </tr>
          <tr>
            <td><a href="https://goo.gl/maps/i8AqGjsGFjokwaxZ9" target="_blank" rel="noreferrer">Theodora Smiley Lacey School</a></td>
            <td colSpan={2}><a href="https://goo.gl/maps/i8AqGjsGFjokwaxZ9" target="_blank" rel="noreferrer">One Merrison Street</a></td>
          </tr>
          <tr>
            <td><a href="https://goo.gl/maps/QUZnfLzDFTx9o7fU6" target="_blank" rel="noreferrer">Benjamin Franklin Middle School</a></td>
            <td><a href="https://goo.gl/maps/QUZnfLzDFTx9o7fU6" target="_blank" rel="noreferrer">1315 Taft Road</a></td>
            <td>(201) 833-5451</td>
          </tr>
          <tr>
            <td><a href="https://goo.gl/maps/HAoPSSbEqkukBSkT7" target="_blank" rel="noreferrer">Thomas Jefferson Middle School</a></td>
            <td><a href="https://goo.gl/maps/HAoPSSbEqkukBSkT7" target="_blank" rel="noreferrer">655 Teaneck Road</a></td>
            <td>(201) 833-5471</td>
          </tr>
           <tr>
              <td><a href="https://goo.gl/maps/v7b4gV5z4rkCmLRF6" target="_blank" rel="noreferrer">Teaneck High School</a></td>
              <td><a href="https://goo.gl/maps/v7b4gV5z4rkCmLRF6" target="_blank" rel="noreferrer">100 Elizabeth Avenue</a></td>
              <td>(201) 833-5400</td>
            </tr>
          <tr>
            <td><a href="https://goo.gl/maps/NHEB64kLx7gNPzjQ9" target="_blank" rel="noreferrer">Teaneck Board Of Education Administrative Offices</a></td>
            <td><a href="https://goo.gl/maps/NHEB64kLx7gNPzjQ9" target="_blank" rel="noreferrer">651 Teaneck Road</a></td>
            <td>(201) 833-5508</td>
          </tr>
        </tbody>
      </table>
      <div className="fdu-container">
                    <h1>Fairleigh Dickinson University</h1>
                    <div className="fdu-card">
                        <div className="card-banner">
                            <a href="https://www.fdu.edu/" target="_blank" rel="noreferrer" className="fdu-logo">
                                <img src="../src/assets/images/fdu-logo.svg" alt="fdu logo" />
                            </a>
                            <address>
                                <strong>Website:</strong> . . . <a href="https://www.fdu.edu/" target="_blank" rel="noreferrer">www.fdu.edu</a>
                                <br/>&ensp;&nbsp;<strong>Phone:</strong> . . . (201) - 692 - 2000
                                <br/><strong>Address:</strong> . . . 1000 River Rd.
                                <br/>&emsp;&emsp;&emsp;&emsp;&emsp;&ensp;&ensp;&nbsp;Teaneck, NJ 07666 
                                <br/>&emsp;&emsp;&emsp;&emsp;&emsp;&ensp;&ensp;&nbsp;USA
                            </address>
                        </div>
                        <div className="map-container">
                            <iframe 
                                style={{border:0}}
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3015.8138839752596!2d-74.03276908435525!3d40.89789733415832!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2fa0be0805fbb%3A0x8fadcc8479300035!2sFairleigh%20Dickinson%20University!5e0!3m2!1sen!2sus!4v1646038022321!5m2!1sen!2sus"
                                width="100%"
                                height="100%" 
                                allowFullScreen="" 
                                loading="lazy"
                                title="map">
                            </iframe>
                        </div>
                    </div>
                </div>
    </main>
  );
}

export default PublicSchools;
