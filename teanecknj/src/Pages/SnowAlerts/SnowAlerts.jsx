import "./snow_alerts.css"
import { Link } from "react-router-dom"

function SnowAlerts() {

  return (
    <main className="snow-alerts-container">
                <h1>Snow Alerts and Snow Removal</h1>
    
                <div className="snow-alerts">
                    <p className="firstparagraph">This page will be updated whenever there is a new Snow storm watch/alert and during a current storm.
                        <br/>Please check periodically throughout the Winter months and/or during a storm for the most updatedinformation.
                    </p>
                    <h2 className="updated">Updated: 2/24/2022 - 1:00 pm</h2>
                    <section className="firstHalf">
                        <p>A WINTER WEATHER ADVISORY REMAINS IN EFFECT FROM 10 PM THIS EVENING TO 1 PM EST FRIDAY...</p>
                        <p>WHAT...Mixed precipitation expected. 
                            Total snow accumulations of 1 to 3 inches and ice accumulations of one tenth to two tenths of an inch.</p>
                        <p>WHERE...Portions of northeast New Jersey.</p>
                        <p>WHEN...From 10 PM this evening to 1 PM EST Friday.</p>
                        <p>IMPACTS...Plan on slippery road conditions. The hazardous conditions could impact the morning
                            commute.</p>
                        <p>PRECAUTIONARY/PREPAREDNESS ACTIONS... Slow down and use caution while traveling. 
                            Check local Department of Transportation information services for the latest road conditions.</p>
                        <br/>
                        <h2 className="safety-tips">Safety Tips</h2>
                        <p>If you MUST drive, have an emergency kit for your car, have a full tank of gas, and don't crowd the plow.
                        <br/>
                        Check <a href="https://511nj.org/home" target="_blank" rel="noreferrer">511nj.org</a> for traffic conditions before hitting the road.</p>
                        <ul className="safety_tips-list">
                            <li>Keep electronic devices charged up</li>
                            <li>Limit time outdoors. If you must go out, bundle up and dress in layers.</li>
                            <li>Report a power outage to your utility company. Do not assume your neighbor has called it in.</li>
                            <li>Bring pets indoors. If you're cold, they're cold!</li>
                            <li>Be a good neighbor! Check on those vulnerable to the cold.</li>
                        </ul>
                        <h2>IMPORTANT MESSAGE</h2>
                        <p>Due to the impending winter storm, all hourly limits and meter fees in Township lots are waived as of
                            8:00 a.m. this morning. Residents are strongly encouraged to use our municipal parking lots without
                            restriction until 24 hours after snow fall has stopped.</p>
                        <p>The current weather forecast calls for snow to start falling at 8:00 p.m. this evening. 
                            Lifting of the municipal parking lot restrictions 12 hours prior to the anticipated snowfall should give everyone ample
                            time to remove vehicles from the roadway before the bad weather sets in later this evening.</p>
                        <p>Failure to remove your vehicle from the roadway after a snow emergency
                            has been declared will result in the issuance of a summons. 
                            A parked vehicle will be subject to removal by tow truck if blocking 
                            the safe passage of emergency vehicles during the declared snow emergency.</p>
                        <p>Please check on your neighbors and those with special needs. 
                            Reach out to my office if I can provide any assistance.
                        <br/>
                        The Teaneck High School FORUM offers snow removal assistance for Teaneck residents. 
                        If you are looking for reliable workers, the students at Teaneck High School are available during the winter months to
                        shovel snow for Teaneck residents for a set fee per visit for an average snowfall of 2” to 3”, 
                        to clear the walkway, steps, and driveway.
                        <br/>
                        Residents should call the Forum in advance to register 
                        as Students and residents are matched based on their home address.
                        <br/>
                        If you are interested, please call the FORUM at 201-833-5400
                        <br/>
                        Thank you for your cooperation and please stay safe during this storm.
                        </p>
                    </section>
                    <hr/>
                    <section className="secondHalf">
                        <h2>Safety Measures - Ice Removal Requirements</h2>
                        <p>With the potential snow/rain/ice arriving all 
                            homeowners, residents, and business owners are being reminded
                            of the following snow and ice regulations, requirements, and safety measures:</p>
                        <h3>SNOW & ICE REMOVAL REQUIREMENTS & REGULATIONS</h3>
                        <ul className="SNOW_ICE_REMOVAL-REQUIREMENTS_REGULATIONS-list">
                            <li>* Commercial properties have <strong>(12) hours</strong> to remove such after the cessation of snowfall</li>
                            <li>* Residential properties have <strong>(24) hours</strong> to remove such after the cessation of snowfall</li>
                            <li>* Corner properties with sidewalk cut-out and/or passage must be sufficiently cleared</li>
                            <li>* DO NOT throw, shovel or place snow into the public street</li>
                            <li>* If there is a fire hydrant at the front of the property, it must be cleared and made visible</li>
                        </ul>
                        <h3>FOR MORE INFORMATION, ORDINANCE, AND TIPS</h3>
                        <ul className="FOR_MORE_INFORMATION_ORDINANCE_TIPS-list">
                            <li>* Have more than (1) sturdy snow shovel on hand</li>
                            <li>* Snow blowers are checked, operable, maintained (oil and gas)</li>
                            <li>* Sufficient snow salt</li>
                            <li>* Snow removal & plowing arrangement made</li>
                            <li>* Wear snow shoes, proper gloves and face/head protection while shoveling</li>
                        </ul>
                        <h3>SNOW REMOVAL ORDINANCE REMINDER</h3>
                        <p>Residents, property owners and managers are being reminded that snow and ice must be removed from public sidewalks in a timely fashion. 
                            Commercial properties must remove such within <strong>(12) hours</strong> after the cessation of the snowfall. 
                            Residential properties have up to <strong>(24) hours</strong> after the cessation of the snowfall to remove snow and ice. 
                            In addition, walkways to the entrances of the properties should be cleared of snow and ice in a
                            timely fashion to allow emergency personnel and mail delivery carriers clear and safe access to the premises. 
                            Also, do not shovel snow into the street, as this slows the efforts by the Department of Public
                            Works to make our streets clear and safe. See below for the full snow removal ordinance, 
                            Township of Teaneck <strong>Section 32-6.</strong></p>
                        <h3><strong>Sec. 32-6.</strong> Snow, ice, weeds, etc., on sidewalks -- Duty of owners and tenants to remove. EN </h3>
                        <ul className="Sec32-6-list">
                            <li>The owners or tenants of land abutting or bordering
                                on the sidewalks of the following public streets, avenues or highways 
                                within the Township of Teaneck shall remove all ice and snow from 
                                the sidewalks in front of such lands within 12 hours after cessation of the fall thereon:
                                <ul>
                                    <li>Cedar Lane. Between Broad Street and Anderson Street Bridge.</li>
                                    <li>Palisade Avenue. Between Court Street and the northerly curbline of the Plaza (east/west).</li>
                                    <li>Queen Anne Road. Between Fort Lee Road and Highwood Street. </li>
                                    <li>Teaneck Road. Between Fycke Lane and Tryon Avenue.</li>
                                    <li>The Plaza <strong>(east/west)</strong>. Between the Plaza <strong>(north/south)</strong> and Palisade Avenue.</li>
                                    <li>The Plaza <strong>(north/south)</strong>. Between Court Street and State Street.</li>
                                    <li>W. Englewood Avenue. Between the Plaza <strong>(north/south)</strong> and Palisade Avenue.</li>
                                </ul>
                            </li>
                            <li>The owners or tenants of land abutting or bordering on the sidewalks of other public
                                    streets, avenues or highways, except as specifically provided for, within the 
                                    Township of Teaneck shall remove ice and snow from the sidewalks in front of such land 
                                    within <strong>24 hours</strong> after cessation of the fall thereon.
                            </li>
                            <li>The owners or tenants of land abutting or bordering upon the sidewalks of public streets,
                                avenues and highways within the township shall remove all grass, weeds, bushes, brush, undergrowth and other
                                impediments from the sidewalks in front of such land within three days after notice to remove the same.
                            </li>
                            <li>Fire hydrant clearance. No person shall maintain within three feet of a fire hydrant,
                                flowers, hedges or trees. All persons owning property contiguous to a fire hydrant shall remove all snow and
                                ice within an area of three feet of such fire hydrant.
                            </li>
                            <li>It shall be the responsibility of the owner or tenant of property at street corners and mid-block
                                where crosswalks exist, when removing snow and ice from the sidewalks, to clear a path through
                                the snow and ice from the sidewalk at corners and mid-block crosswalks to the plowed section of the 
                                street to allow pedestrians access from the sidewalk to the plowed portion of the street.
                                <dl className="ordinance-dictionary-list">
                                    <dt>[R.O. 1951,</dt>
                                    <dd>
                                        ch.
                                        26, &sect; 2;
                                    </dd>
                                    <dt>Ord. No. 3102,</dt>
                                    <dd>
                                        6-23-1987 &sect; 1;
                                    </dd>
                                    <dt>Ord. No. 3409,</dt>
                                    <dd>
                                        11-29-1994, &sect;&sect; 1 and 2;
                                    </dd>
                                    <dt>Ord. No. 3452,</dt>
                                    <dd>
                                        3-26-1996, &sect; 1.]
                                    </dd>
                                </dl>
                            </li>
                        </ul>
                        <h3 className="FAILURE_TO_COMPLY">FAILURE TO COMPLY MAY RESULT IN ENFORCEMENT ACTIONS 
                            INCLUDING PENALTIES UP TO $500 PER CITATION!!!</h3>
                        <p>To sign up for Township advisories and alerts, please go to the Township of Teaneck website's main page at:
                            <br/><Link to="/news_letter_signup">www.townshipofteanecknj.gov</Link> (under "Sign up for Township Alerts").
                        </p>
                        <h3 className="snow_removal">Snow Removal</h3>
                        <p>Parking of any vehicle on any portion of a public street is prohibited whenever snow is falling and
                            the accumulation is such that it covers the public streets in 
                            the Township and plowing is required, <strong>except</strong> where designated. 
                            The term “snow” includes sleet, hail and/or ice.
                        </p>
                        <br/>
                        <ul className="snow_removal-list">
                            <li>Before a storm begins, the main streets will be pre-treated with an environmentally safe
                                solution that reduces the freezing temperature at which snow freezes.</li>
                            <li>During the storm, snow plows will concentrate on keeping two lanes clear on every street.</li>
                            <li>After a storm, plows will return to widen the streets curb line to curb line.</li>
                        </ul>
                        <p>During winter months, snow and ice must be removed from public sidewalks after cessation of a storm.
                            Commercial property owners or tenants have 12 hours to clear sidewalks; residential owners have 24 hours. 
                            Additionally, people who own corner properties (and at mid-block crosswalks) must shovel a pathway
                            from their shovelled sidewalk to the plowed portion of the street so that pedestrians can cross safely.
                        </p>
                        <h3 className="please">PLEASE wait to do your final clean-up after the streets are done which is typically 2
                            to 6 hours after the storm is over.</h3>
                        <p>When a snow emergency is in effect, you must move your vehicles off of all 
                            Township streets unless they are in one of the posted areas. 
                            If you can not move your vehicle or comply with the law, call the Police Department 
                            at 201-837-2600 to tell them about your problem.</p>
                        <h3 className="while">While these streets or areas of streets are exempt from the "no parking during snow
                            emergencies", all other parking restrictions remain in effect.</h3>
                        <h3 className="These_streets_are">These streets are:</h3>
                        <ol className="These_streets_are-list">
                            <li>All on-street designated handicapped parking spaces.</li>
                            <li>Alma Terrace. North side, Chestnut Avenue to Elm Avenue.</li>
                            <li>Amsterdam Avenue. Both sides, Teaneck Road to a 150 west thereof.</li>
                            <li>Ayers Court. Both sides.</li>
                            <li>Beech Street. East side, from the northeasterly curbline of Fort Lee Road 
                                to a point 140 feet north thereof.</li>
                            <li>Bergen Avenue. Both sides, Maple Street to 100 feet south of Blauvelt Street.</li>
                            <li>Beverly Road. Both sides, Elm Avenue to River Road.</li>
                            <li>East Cedar Lane. Southside, from Azalea Court to entrance of Overpeck County Golf Course.</li>
                            <li>Elm Avenue. Both sides, Alma Terrace to North Street</li>
                            <li>Hill Street. West side.</li>
                            <li>Hillside Avenue. North side, starting from a point 55 feet east 
                                of the extended easterly curb line of Woodbine Street and running easterly therefrom for a distance of 50 feet.</li>
                            <li>Larch Avenue. East side, from Hillcrest Street to North Street.</li>
                            <li>Linden Avenue. West side, from Kipp Street to North Street.</li>
                            <li>Linden Avenue. Both sides, from Alma Terrace to North Street.</li>
                            <li>Lozier Place. Both sides.</li>
                            <li>Minell Place. North side, Teaneck Road to Richard Court.</li>
                            <li>Parkview Drive. East side.</li>
                            <li>Pembroke Street. West side, from 186 feet south of Northumberland Road to its end.</li>
                            <li>South Strand. East side, from a point approximately 40 feet north of the extended northerly curbline of Northumberland Road, extending 95 feet north therefrom.</li>
                            <li>State Street. Both sides, Teaneck Road to Terrace Circle.</li>
                            <li>Sterling Place. North side, from Red Road to Prince Street.</li>
                            <li>Terhune Street. Both sides, Chestnut Avenue to Linden Avenue.</li>
                            <li>Vandelinda Avenue. Both sides, from Palisade Avenue west to its end.</li>
                            <li>Vandelinda Avenue. North side, from Palisade Avenue to 322 feet east thereof.</li>
                            <li>Washington Place. North side, Teaneck Road to Crescent Avenue.</li>
                        </ol>
                        <p>For additional off street parking, residents are encouraged to use any of the municipal parking lots.
                            Beginning six (6) hours before snow fall is predicted to start and until 24 hours after snow fall
                            has stopped; all hourly limits and meter fees in Township lots are waived. Please refer to the
                            Township’s website for the list of municipal parking lots and authorized parking areas.</p>
                        <h3 className="locations_of_Municipal_parking">The locations of the Municipal parking lots are:</h3>
                        <ol className="locations_of_Municipal_parking-list">
                            <li>East side of Teaneck Road off Beveridge Street.</li>
                            <li>West side of Teaneck Road at Orchard Street.</li>
                            <li>West side of Teaneck Road, between Church Street and Bogert Street.</li>
                            <li>North side of State Street opposite Lozier Place.
                            </li>
                            <li>North side of State Street, west of Terrace Circle.</li>
                            <li>Behind stores on west side of Queen Anne Road, north of West Englewood Avenue.</li>
                            <li>West of Queen Anne Road, north of Court Street.</li>
                            <li>North end of Votee Park, south of Court Street.</li>
                            <li>North of Cedar Lane at Garrison Avenue and Beverly Road.</li>
                            <li>South of Cedar Lane, between American Legion Drive and Chestnut Avenue.</li>
                            <li>Northwest corner of Cedar Lane and Elm Avenue.</li>
                            <li>Southeast corner of Beverly Road and River Road.</li>
                            <li>South side of Beverly Road, opposite Williams Avenue.</li>
                            <li>East side of River Road and Phelps Park.</li>
                            <li>Southeast corner of DeGraw Avenue and Queen Anne Road.</li>
                            <li>South end of Votee Park and Colonial Court.</li>
                            <li>Municipal Building, at the northwest corner of Cedar Lane and Teaneck Road.</li>
                            <li>East side of Glenwood Avenue, south of Lindbergh Boulevard.</li>
                            <li>Municipal Compost site - foot of Lindbergh Boulevard, east of Glenwood Avenue.</li>
                        </ol>
                    </section>
                </div>
            </main>
  )
}

export default SnowAlerts;
