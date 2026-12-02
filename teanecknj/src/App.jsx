import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Nav from "./components/Nav/Nav.jsx"
import Aside from "./components/Aside/Aside.jsx"
import Main from "./components/Main/Main.jsx"
import Footer from "./components/Footer/Footer.jsx"
import PublicSchools from "./Pages/PublicSchools/PublicSchools.jsx"
import LocalParks from "./Pages/LocalParks/LocalParks.jsx";
import DepartmentOfPublicWorks from "./Pages/DepartmentOfPublicWorks/DepartmentOfPublicWorks.jsx";
import NewsLetter from "./Pages/NewsLetter/NewsLetter.jsx";
import SnowAlerts from "./Pages/SnowAlerts/SnowAlerts.jsx";
import RecyclingCalendar from "./Pages/RecyclingCalendar/RecyclingCalendar.jsx";
import RecyclingDepotInformation from "./Pages/RecyclingDepotInformation/RecyclingDepotInformation.jsx";
import RulesAndRegulations from "./Pages/RulesAndRegulations/RulesAndRegulations.jsx";
import RecyclingQuickReference from "./Pages/RecyclingQuickReference/RecyclingQuickReference.jsx";
import ZoneMap from "./Pages/ZoneMap/ZoneMap.jsx";
function App() {

  return (
    <>
      <Nav />
      <Aside />
      <Routes>
        <Route path="/" exact element={<Main />} />
        <Route path="/public_schools" exact element={<PublicSchools />} />
        <Route path="/local_parks" exact element={<LocalParks />} />
        <Route path="/department_of_public_works" exact element={<DepartmentOfPublicWorks />} />
        <Route path="/news_letter" exact element={<NewsLetter />} />
        <Route path="/snow_alerts" exact element={<SnowAlerts />} />
        <Route path="/recycling_calendar" exact element={<RecyclingCalendar />} />
        <Route path="/recycling_depot_information" exact element={<RecyclingDepotInformation />} />
        <Route path="/rules_and_regulations" exact element={<RulesAndRegulations />} />
        <Route path="/recycling_quick_reference_calendar" exact element={<RecyclingQuickReference />} />
        <Route path="/zone_map" exact element={<ZoneMap />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App;
