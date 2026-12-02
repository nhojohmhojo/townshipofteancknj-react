import { useState } from "react";
import { Link, useMatch, useResolvedPath } from "react-router-dom";
import "./nav.css"
import ContactModal from "../ContactModal/ContactModal";

function CustomListItem({ to, children, ...props }) {
	const resolvedPath = useResolvedPath(to)
	const isCurrent = useMatch({ path: resolvedPath.pathname, end: true })
	return (
		<li>
			<Link className={isCurrent ? "current-page" : ""} to={to} {...props}>{children}</Link>
		</li>
	);
};

function Nav() {
  const [openModal, setOpenModal] = useState(false)

  return (
    <>
      <nav>
        <Link to="/" className="logo">
            <h1>Teaneck</h1>
        </Link>
        <ul className="nav-links">
            <CustomListItem to="/">Home</CustomListItem>
            <CustomListItem to="/public_schools">Public Schools</CustomListItem>
            <CustomListItem to="/local_parks">Local Parks</CustomListItem>
            <CustomListItem to="/department_of_public_works">Department of Public Works</CustomListItem>
        </ul>
        <button className="contact-btn" onClick={() => {
						setOpenModal(true);
					}}>
						CONTACT
					</button>
    </nav>
    {openModal && <ContactModal setOpenModal={setOpenModal}/>}
    </>
  )
}
 export default Nav