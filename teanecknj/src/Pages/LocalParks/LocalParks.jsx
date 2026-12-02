import { Fragment } from "react";
import "./local_parks.css"
import Card from "../../components/Card/Card.jsx"

function LocalParks() {

  return (
    <>
    <main className="local-parks">
                <h1>Local Parks</h1>
                <Card 
                    name="Ammann Park"
                    location="302 Fort Lee Road Teaneck, NJ 07666"
                    description="5.3 Acres, Playground Equipment, 60' Softball field, 2 Tennis Courts, Walking/bike paths,
                                Basketball Court (Seasonally illuminated for evening use), Sprinklers. (Organized leagues require permits
                                for ccourt or field use, permits have preference)"
                    map={<Fragment><iframe title="map" style={{border: 0, borderRadius: "4px", width: "inherit", height: "inherit"}} src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3017.0637963892086!2d-74.0178789843559!3d40.87047413584175!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2f74f07135f99%3A0x517b28df97c5e5cd!2sAmmann%20Park!5e0!3m2!1sen!2sus!4v1644661235485!5m2!1sen!2sus" 
                                    allowFullScreen="" loading="lazy"></iframe></Fragment>} 
                />
                
                <Card
                    name="Argonne Park"
                    location="Aspen terrace Teaneck, NJ 07666"
                    description="54 Acres, Playground equipment, 60' Softball field, Basketball Court, 4 Tennis courts,
                                Sprinklers. (Organized leagues require permits for court or field use, permits have preference)"
                    map={<Fragment><iframe title="map" style={{border: 0, borderRadius: "4px", width: "inherit", height: "inherit"}}  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3015.8043006747516!2d-73.99602258435526!3d40.89810753414557!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2f0e7c8415037%3A0xeeb8599af4649686!2sArgonne%20Park!5e0!3m2!1sen!2sus!4v1644661544017!5m2!1sen!2sus"
                                    allowFullScreen="" loading="lazy"></iframe></Fragment>}
                />
                
                <Card
                    name="Bernard E. Brooks Park"
                    location="Van Cortlandt Terrace Teaneck, NJ 07666"
                    description="4.8 Acres, Playground equipment, Exercise Stations, 60' Baseball field, 3 Basketball courts, 
                                Sprinklers, Walking/Bike Paths. (Organized leagues require permits for court or field use, permits have preference)"
                    map={<Fragment><iframe title="map" style={{border: 0, borderRadius: "4px", width: "inherit", height: "inherit"}}   
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3015.5006139490893!2d-73.99602588435518!3d40.9047681337363!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2f0fab302a645%3A0xb167533f51dc8887!2sBernard%20E.%20Brooks%20Park!5e0!3m2!1sen!2sus!4v1644664409623!5m2!1sen!2sus"
                                    allowFullScreen="" loading="lazy"></iframe></Fragment>}
                />

                <Card 
                    name="Clarence W Brett Park at Historic New Bridge Landing"
                    location="1663 River Rd, Teaneck, NJ 07666"
                    description="11 Acres, Natural Areas"
                    map={<Fragment><iframe title="map" style={{border: 0, borderRadius: "4px", width: "inherit", height: "inherit"}}   
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3015.1134894922607!2d-74.02778878435494!3d40.91325743321491!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2f08234422843%3A0x3794015c7b0c1155!2sClarence%20W%20Brett%20Park%20at%20Historic%20New%20Bridge%20Landing!5e0!3m2!1sen!2sus!4v1644661923915!5m2!1sen!2sus"
                                    allowFullScreen="" loading="lazy"></iframe></Fragment>}
                />

                <Card
                    name="Continental Park"
                    location="661 Roemer Ave Teaneck, NJ 07666"
                    description="1.2 Acres, Natural Areas"
                    map={<Fragment><iframe title="map" style={{border: 0, borderRadius: "4px", width: "inherit", height: "inherit"}}   
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3015.0011607130778!2d-74.02287993435488!3d40.91572043306379!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2f086530b32f3%3A0x60811be1025e5263!2sContinental%20Park%2C%20661%20Roemer%20Ave%2C%20Teaneck%2C%20NJ%2007666!5e0!3m2!1sen!2sus!4v1644662032326!5m2!1sen!2sus"
                                    allowFullScreen="" loading="lazy"></iframe></Fragment>}
                />

                <Card
                    name="Coolidge Park"
                    location="15-1129 Loraine Ave, Teaneck, NJ 07666"
                    description="0.57 Acres, Playground Equipment, Basketball Court (Seasonally illuminated for evening use),
                                Sprinkler. (Organized leagues require permits for court or field use, permits have preference)"
                    map={<Fragment><iframe title="map" style={{border: 0, borderRadius: "4px", width: "inherit", height: "inherit"}}   
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3016.2103654260513!2d-73.99676138435548!3d40.88920013469226!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2f0db4cccfe31%3A0xb3cb3207619ceac2!2sCoolidge%20Park!5e0!3m2!1sen!2sus!4v1644662188406!5m2!1sen!2sus"
                                    allowFullScreen="" loading="lazy"></iframe></Fragment>}
                />

                <Card
                    name="Dr. Barnett S. Bookstaver Park"
                    location="Beverly Road Teaneck, NJ 07666"
                    description="1.5 Acres, Natural Area"
                    map={<Fragment><iframe title="map" style={{border: 0, borderRadius: "4px", width: "inherit", height: "inherit"}}   
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3016.1916990052587!2d-74.0213677843745!3d40.889609634667146!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2f0a53786ba0b%3A0x88040e406680de4f!2sDr.Barnett&#39;s%20Bookstaver%20Park!5e0!3m2!1sen!2sus!4v1644662381364!5m2!1sen!2sus"
                                    allowFullScreen="" loading="lazy"></iframe></Fragment>}
                />

                <Card
                    name="Dr. Martin Luther King Jr. Park"
                    location="873-899 Broad St, Teaneck, NJ 07666"
                    description="1.2 Acres, Playground equipment, Sprinkler"
                    map={<Fragment><iframe title="map" style={{border: 0, borderRadius: "4px", width: "inherit", height: "inherit"}}   
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d774649.4466377894!2d-74.53423322136342!3d40.674532990557225!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2f0b7f1b8efbd%3A0xac62d88711c52a46!2sMartin%20Luther%20King%20Jr%20Children&#39;s%20Park!5e0!3m2!1sen!2sus!4v1644662519730!5m2!1sen!2sus"
                                    allowFullScreen="" loading="lazy"></iframe></Fragment>}
                />  

                <Card
                    name="Elenor Manning Kieliszek Greenbelt Park"
                    location="Belle Avenue and Route 4 West Teaneck, NJ 07666"
                    description="2.2 Acres, Natural areas"
                    map={<Fragment><iframe title="map" style={{border: 0, borderRadius: "4px", width: "inherit", height: "inherit"}}   
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3016.018784557729!2d-74.01988628437425!3d40.89340283443434!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2f0bca82f9a31%3A0xfbf94294fb2b7d97!2sBelle%20Ave%2C%20Teaneck%2C%20NJ%2007666!5e0!3m2!1sen!2sus!4v1644662768523!5m2!1sen!2sus"
                                    allowFullScreen="" loading="lazy"></iframe></Fragment>}
                />

                <Card
                    name="Francis E. Hall Veterans Park"
                    location="Windsor Road Teaneck, NJ 07666"
                    description="3 Acres, Natural Area"
                    map={<Fragment><iframe title="map" style={{border: 0, borderRadius: "4px", width: "inherit", height: "inherit"}} 
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3015.0161245233553!2d-74.00505748437378!3d40.91539233308386!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2f0f563ba9417%3A0xb8de4a78e7e64a8!2sWindsor%20Rd%2C%20New%20Jersey!5e0!3m2!1sen!2sus!4v1644662888057!5m2!1sen!2sus"
                                    allowFullScreen="" loading="lazy"></iframe></Fragment>}
                />

                <Card
                    name="Harte Park"
                    location="Glenwood Avenue and Roosevelt Avenue Teaneck, NJ 07666"
                    description="0.49 Acres, Playground Equipment"
                    map={<Fragment><iframe title="map" style={{border: 0, borderRadius: "4px", width: "inherit", height: "inherit"}} 
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3016.810129622926!2d-74.00316478437468!3d40.87604083550018!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2f734ab5a9b39%3A0x5e32f99c7bd52e8!2sRoosevelt%20St%20%26%20Glenwood%20Ave%2C%20Teaneck%2C%20NJ%2007666!5e0!3m2!1sen!2sus!4v1645594326957!5m2!1sen!2sus"
                                    allowFullScreen="" loading="lazy"></iframe></Fragment>}
                />
                
                <Card
                    name="Hawthorne Park"
                    location="Lucy Avenue Teaneck, NJ 0766"
                    description="15 Acres, Playground equipment, 60' Softball field, 60' Baseball field, 90' Baseball field, 2 Tennis
                                courts, Above ground swimming pool, Green house (Organized leagues require permits for court or
                                field use, permits have preference)"
                    map={<Fragment><iframe title="map" style={{border: 0, borderRadius: "4px", width: "inherit", height: "inherit"}} 
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3016.710121488118!2d-74.00290308437461!3d40.87823533536541!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2f1a7d070e9dd%3A0xa02ef010c27d3a12!2sHawthorne%20Park!5e0!3m2!1sen!2sus!4v1645594464647!5m2!1sen!2sus"
                                    allowFullScreen="" loading="lazy"></iframe></Fragment>}
                />

                <Card
                    name="Herrick Park"
                    location="Herrick Avenue Teaneck, NJ 07666"
                    description="2.8 Acres, Playground equipment, 60' Softball field, Basketball court, Wading pool (Organized leagues
                           require permits for court or field use, permits have preference)"
                    map={<Fragment><iframe title="map" style={{border: 0, borderRadius: "4px", width: "inherit", height: "inherit"}} 
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3016.520324003834!2d-74.02535308437456!3d40.88239983510974!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2f0ac6e3e320d%3A0xb777a8da972ff481!2sHerrick%20Park!5e0!3m2!1sen!2sus!4v1645594604852!5m2!1sen!2sus"
                                    allowFullScreen="" loading="lazy"></iframe></Fragment>}
                />

                <Card
                    name="Mackel Park"
                    location="Teaneck Road and Genesee Avenue Teaneck, NJ 07666"
                    description="0.2 Acres, Playground equipment, Wading pool, Walking/bike paths"
                    map={<Fragment><iframe title="map" style={{border: 0, borderRadius: "4px", width: "inherit", height: "inherit"}} 
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d753.9716664166222!2d-74.00144287076876!3d40.89630091244244!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2f0ea031187b7%3A0xbaf38e32ddc54da9!2sGenesee%20Ave%20%26%20Teaneck%20Rd%2C%20Teaneck%2C%20NJ%2007666!5e0!3m2!1sen!2sus!4v1645594983372!5m2!1sen!2sus"
                                    allowFullScreen="" loading="lazy"></iframe></Fragment>}
                />

                <Card
                    name="Marie Andreas Memorial Park"
                    location="River Road and West Englewood Avenue Teaneck, NJ 07666"
                    description="23 Acres, Playground Equipment, 1 Tennis Court, Natural Area, Walking paths (Organized leagues
                                require permits for court or field use, permits have preference)"
                    map={<Fragment><iframe title="map" style={{border: 0, borderRadius: "4px", width: "inherit", height: "inherit"}} 
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3015.3677524420737!2d-74.02570803437392!3d40.90768183355761!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2f09c9bf89acd%3A0x91ca0aa35cea880f!2sAndreas%20Park!5e0!3m2!1sen!2sus!4v1645595350451!5m2!1sen!2sus"
                                    allowFullScreen="" loading="lazy"></iframe></Fragment>}
                />

                <Card
                    name="Milton A Votee Park"
                    location="Palisade Avenue Teaneck, NJ 07666"
                    description="40 Acres, Playground equipment, 60' Softball, 60'&90' Baseball, Picnic area w/grills, Amphitheater, 2
                                Basketball, Football/Soccer fields, 4 Tennis, Wading pool, in-ground pool, Walking/bike paths, Handball, 
                                all-inclusive playground (Organized leagues require permits for court or field use, permits have preference)"
                
                    map={<Fragment><iframe title="map" style={{border: 0, borderRadius: "4px", width: "inherit", height: "inherit"}} 
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3015.855778944516!2d-74.00797659999999!3d40.896978399999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2f0959d3dbf9b%3A0x4381c7e0df0a0f1e!2sMilton%20A.%20Votee%20Park!5e0!3m2!1sen!2sus!4v1645595531555!5m2!1sen!2sus"
                                    allowFullScreen="" loading="lazy"></iframe></Fragment>}
                />

                <Card
                    name="Phelps Park"
                    location="River Road & Sagamore Avenue Teaneck, NJ 07666"
                    description="16 Acres, Playground equipment, 2 - 60' Softball fields, Picnic area w/grill, Basketball court, 4
                                Tennis courts, Wading pool, Fenced dog walk area, Walking/bike paths, 
                                Volleyball court (Organized leagues require permits for court or field use, permits have preference)"
                    map={<Fragment><iframe title="map" style={{border: 0, borderRadius: "4px", width: "inherit", height: "inherit"}} 
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3015.920665275051!2d-74.02963038437431!3d40.895555134302114!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2f0a0dd4a4c3d%3A0x31bcac8a6c418d44!2sPhelps%20Park!5e0!3m2!1sen!2sus!4v1645595615927!5m2!1sen!2sus"
                                    allowFullScreen="" loading="lazy"></iframe></Fragment>}
                />

                <Card
                    name="Sagamore Park"
                    location="Belle Avenue Teaneck, NJ 07666"
                    description="4.5 Acres, Playground equipment, 60' Softball field, Basketball court, Wading pool (Organized leagues
                                require permits for court or field use, permits have preference)"
                    map={<Fragment><iframe title="map" style={{border: 0, borderRadius: "4px", width: "inherit", height: "inherit"}} 
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3016.094681277678!2d-74.02008248437447!3d40.891737934536636!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2f0bb2dc1c10f%3A0x99313ee19adc8d9c!2sSagamore%20Park!5e0!3m2!1sen!2sus!4v1645595736630!5m2!1sen!2sus"
                                    allowFullScreen="" loading="lazy"></iframe></Fragment>}
                />

                <Card
                    name="Senator Matthew Feldman Nature Preserve"
                    location="Roemer Avenue Teaneck, NJ 07666"
                    description="15 Acres, Natural area, Walking/bike paths"
                    map={<Fragment><iframe title="map" style={{border: 0, borderRadius: "4px", width: "inherit", height: "inherit"}} 
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6030.118063712992!2d-74.02665212238246!3d40.914451524910774!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2f0869136880b%3A0x8784a1f577a3d2ee!2sMatthew%20Feldman%20Nature%20Preserve%2C%20Roemer%20Ave%2C%20Teaneck%2C%20NJ%2007666!5e0!3m2!1sen!2sus!4v1645595822014!5m2!1sen!2sus"
                                    allowFullScreen="" loading="lazy"></iframe></Fragment>}
                />

                <Card
                    name="Terhune Park"
                    location="River Road Teaneck, NJ 07666"
                    description="10 Acres, Playground equipment, 60' Softball field, 1 Soccer field, 
                                2 Tennis courts, Wading pool, Walking/bike paths 
                                (Organized leagues require permits for court or field use, permits have preference)"
                    map={<Fragment><iframe title="map" style={{border: 0, borderRadius: "4px", width: "inherit", height: "inherit"}} 
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3016.39303295055!2d-74.03477138437448!3d40.885192634938456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2fa00d3ead5d3%3A0x77342c788d164f31!2sTerhune%20Park!5e0!3m2!1sen!2sus!4v1645596085901!5m2!1sen!2sus"
                                    allowFullScreen="" loading="lazy"></iframe></Fragment>}
                />

                <Card
                    name="Tokoloka Park"
                    location="Between Maitland Avenue & Chruchill Road Teaneck, NJ 07666"
                    description="11 Acres, Natural Area"
                    map={<Fragment><iframe title="map" style={{border: 0, borderRadius: "4px", width: "inherit", height: "inherit"}} 
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3015.2659385069596!2d-74.0222858843739!3d40.909914533420405!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2f08511c53e57%3A0x690d90bbc8f057bc!2sTokoloka%20Park!5e0!3m2!1sen!2sus!4v1645596232277!5m2!1sen!2sus"
                                    allowFullScreen="" loading="lazy"></iframe></Fragment>}
                />

                <Card
                    name="Windsor Park"
                    location="Windsor Road Teaneck, NJ"
                    description="41 Acres, Natural area"
                    map={<Fragment><iframe title="map" style={{border: 0, borderRadius: "4px", width: "inherit", height: "inherit"}} 
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3015.398514151918!2d-74.00612688437403!3d40.90700723359892!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2f0f29d044759%3A0xcef362640e791b2b!2sWindsor%20Park!5e0!3m2!1sen!2sus!4v1645596462474!5m2!1sen!2sus"
                                    allowFullScreen="" loading="lazy"></iframe></Fragment>}
                />
                <a className="to-top" href="#top">Back to Top</a>
            </main>
            </>
  )
}

export default LocalParks;
