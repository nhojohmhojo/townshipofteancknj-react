import "./photostack.css";

function PhotoStack({ setOpenPhotostack }) {

    return (
        <div
            className="photoModal-bg"
            onClick={() => setOpenPhotostack(false)}
        >
            <div
                className="photoModal"
                role="dialog"
                aria-modal="true"
                aria-label="Teaneck PhotoStack Gallery"
                onClick={(e) => e.stopPropagation()}
            >
                <img
                    alt="PhotoStack logo"
                    className="photostack"
                    src="/src/assets/images/photostack.svg"
                />

                <div className="img1">
                    <ul>
                        <li id="teaneck">
                            <a href="/" title="Teaneck Home Page"></a>
                        </li>

                        <li id="fdu">
                            <a
                                href="https://www.fdu.edu/"
                                target="_blank"
                                rel="noreferrer"
                                title="Fairleigh Dickinson University"
                            ></a>
                        </li>
                    </ul>
                </div>

                <div className="img2">
                    <ul>
                        <li id="municipal">
                            <a
                                href="/src/assets/images/TeaneckMunicipalBuilding.jpg"
                                title="Teaneck Municipal Building"
                            ></a>
                        </li>
                    </ul>
                </div>

                <div className="img3">
                    <ul>
                        <li id="armory">
                            <a
                                href="https://goo.gl/maps/688RQ7yVQ5FS51wj9"
                                target="_blank"
                                rel="noreferrer"
                                title="Teaneck Armory"
                            ></a>
                        </li>
                    </ul>
                </div>

                <div className="img4">
                    <ul>
                        <li id="fireHouse2">
                            <a
                                href="https://goo.gl/maps/wwRwNnxTubDyqmrp9"
                                target="_blank"
                                rel="noreferrer"
                                title="Teaneck Fire Station #2"
                            ></a>
                        </li>
                    </ul>
                </div>

                <div className="img5">
                    <ul>
                        <li id="fireHouse3">
                            <a
                                href="https://goo.gl/maps/3WNP12ZmpC4GLm9H7"
                                target="_blank"
                                rel="noreferrer"
                                title="Teaneck Fire Station #3"
                            ></a>
                        </li>
                    </ul>
                </div>

                <div className="img6">
                    <ul>
                        <li id="fireHouse4">
                            <a
                                href="https://goo.gl/maps/38LqhUJ8nH3dqzmW7"
                                target="_blank"
                                rel="noreferrer"
                                title="Teaneck Fire Station #4"
                            ></a>
                        </li>
                    </ul>
                </div>

                <div className="img7">
                    <ul>
                        <li id="voteePark">
                            <a
                                href="/src/assets/images/votee_park_band_shell_back.jpg"
                                target="_blank"
                                rel="noreferrer"
                                title="Votee Park Band Shell"
                            ></a>
                        </li>
                    </ul>
                </div>

                <div className="img8">
                    <ul>
                        <li id="pipe1">
                            <a href="https://goo.gl/maps/tgZaBQhUxZmhGPio7" target="_blank" rel="noreferrer" title="Teaneck Creek Conservancy Pipe #1"></a>
                        </li>

                        <li id="pipe2">
                            <a href="https://goo.gl/maps/tgZaBQhUxZmhGPio7" target="_blank" rel="noreferrer" title="Teaneck Creek Conservancy Pipe #2"></a>
                        </li>

                        <li id="pipe3">
                            <a href="https://goo.gl/maps/tgZaBQhUxZmhGPio7" target="_blank" rel="noreferrer" title="Teaneck Creek Conservancy Pipe #3"></a>
                        </li>

                        <li id="pipe4">
                            <a href="https://goo.gl/maps/tgZaBQhUxZmhGPio7" target="_blank" rel="noreferrer" title="Teaneck Creek Conservancy Pipe #4"></a>
                        </li>

                        <li id="pipe5">
                            <a href="https://goo.gl/maps/tgZaBQhUxZmhGPio7" target="_blank" rel="noreferrer" title="Teaneck Creek Conservancy Pipe #5"></a>
                        </li>
                    </ul>
                </div>

                <button
                    type="button"
                    className="photoModal-close"
                    aria-label="Close PhotoStack"
                    onClick={() => setOpenPhotostack(false)}
                >
                    &times;
                </button>
            </div>
        </div>
    );
}

export default PhotoStack;