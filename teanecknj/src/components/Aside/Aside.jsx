import { Link } from "react-router-dom";
import "./aside.css"

function Aside() {

  return (
    <>
    <aside>
        <h1>Addtional Links</h1>
        <ul className="sidebar-links">
            <li><h2>COVID-19 Vaccine & Testing Info</h2>
            <ul>
                <li><a href="https://www.nj.gov/health/vaccines/"  target="__blank">FAQ Regaurding the Vaccine</a></li>
                <li><a href="https://www.cdc.gov/vaccines/index.html" target="__blank">The CDC's information Regaurding the Vaccine</a></li>
                <li><a href="https://www.nj.gov/health/covid-19/information/vaccines/" target="__blank">The State of New Jersey's information and current eligibility
                                requirements on the COVID-19 Vaccine</a></li>
            </ul>
            </li>
            <li><Link to="/news_letter"><h2>Sign Up for Township Alerts</h2></Link></li>
            <li><Link to="/snow_alerts"><h2>Snow Alerts</h2></Link></li>
            <li><h2>2022 Recycling Calendar</h2>
                <ul>
                    <li><Link to="/recycling_calendar">Recycling Calendar "TEANECK TIMES" 2022" (PDF)</Link></li>
                    <li><Link to="/recycling_depot_information">Recycling Depot information</Link></li>
                    <li><Link to="/rules_and_regulations">Rules & Regulations</Link></li>
                    <li><Link to="/zone_map">Zone Map (PDF)</Link></li>
                    <li><Link to="/recycling_quick_reference_calendar">Recycling Quick Reference Calendar</Link></li>
                </ul>
            </li>
        </ul>
    </aside>
    </>
  )
}

export default Aside;
