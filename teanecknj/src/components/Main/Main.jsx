import "./main.css";
import PhotoStack from "../PhotoStack/PhotoStack.jsx";
import { useState } from "react";

function Main() {
    const [openPhotostack, setOpenPhotostack] = useState(false);

    const handleOpenPhotostack = () => {
        setOpenPhotostack(true);
    };

    return (
        <>
            <main className="home">
                <div className="local-news">
                    <h1>Local News</h1>

                    <button
                        type="button"
                        aria-label="Open Teaneck PhotoStack"
                        onClick={handleOpenPhotostack}
                    >
                    </button>

                    <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Magni ex quas suscipit dolorem saepe nesciunt veritatis
                        perspiciatis nobis, est pariatur molestiae inventore enim
                        earum, fuga nostrum amet libero recusandae dolor aut qui
                        reiciendis voluptas maiores maxime! Hic, illum minima
                        iusto eum eos reiciendis ducimus earum iure maxime aut,
                        aliquam asperiores.
                    </p>

                    <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Labore exercitationem possimus repudiandae vel soluta
                        ipsa tempore dolorum laborum voluptas doloremque neque
                        omnis quibusdam deserunt nesciunt nulla nostrum earum,
                        modi ut architecto qui dolore? Esse debitis architecto
                        rem placeat expedita quae, iste reiciendis error non sed
                        molestias ex tenetur totam quod.
                    </p>
                </div>

                <div className="calendar-of-events">
                    <h1>Calendar of Events</h1>

                    <table>
                        <thead>
                            <tr>
                                <th>Sun</th>
                                <th>Mon</th>
                                <th>Tue</th>
                                <th>Wed</th>
                                <th>Thu</th>
                                <th>Fri</th>
                                <th>Sat</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td></td>
                                <td>Council Meeting</td>
                                <td>Teaneck Board of Education Meeting</td>
                                <td>Planning Board Meeting</td>
                                <td>Parks, Playgrounds, & Recreation Advisory Board</td>
                                <td>Board of Adjustment Meeting</td>
                                <td></td>
                            </tr>

                            <tr>
                                <td></td>
                                <td>Parks, Playgrounds, & Recreation Advisory Board</td>
                                <td>Board of Adjustment Meeting</td>
                                <td>Council Meeting</td>
                                <td>Cedar Lane Management Group</td>
                                <td>Library Board of Trustees Meeting</td>
                                <td></td>
                            </tr>

                            <tr>
                                <td></td>
                                <td></td>
                                <td></td>
                                <td>SCAB Meeting Board of Adjustment Special Meeting</td>
                                <td></td>
                                <td></td>
                                <td></td>
                            </tr>

                            <tr>
                                <td></td>
                                <td>PAAB Meeting</td>
                                <td>Council Meeting</td>
                                <td>Historic Preservation Commission Meeting</td>
                                <td>STAB Meeting</td>
                                <td></td>
                                <td></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </main>

            {openPhotostack && (
                <PhotoStack
                    setOpenPhotostack={setOpenPhotostack}
                />
            )}
        </>
    );
}

export default Main;