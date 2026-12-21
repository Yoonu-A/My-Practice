import { useState } from "react";

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <>
            <style>{`
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }

                body {
                    font-family: Arial, sans-serif;
                    background: #f4f6fb;
                }

                .navbar {
                    width: 100%;
                    background: #14213d;
                    padding: 18px 6%;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    position: sticky;
                    top: 0;
                    z-index: 1000;
                    box-shadow: 0 4px 15px rgba(0,0,0,.1);
                }

                .logo {
                    color: white;
                    font-size: 25px;
                    font-weight: 800;
                    text-decoration: none;
                }

                .logo span { color: #38bdf8; }

                .nav-links {
                    display: flex;
                    align-items: center;
                    gap: 24px;
                    list-style: none;
                }

                .nav-links a {
                    color: #dbeafe;
                    text-decoration: none;
                    font-size: 13px;
                    font-weight: 600;
                    transition: .3s;
                }

                .nav-links a:hover,
                .nav-links a.active { color: #38bdf8; }

                .nav-icons {
                    display: flex;
                    align-items: center;
                    gap: 20px;
                }

                .nav-icons a {
                    color: white;
                    font-size: 18px;
                    text-decoration: none;
                }

                .nav-icons a:hover { color: #38bdf8; }

                .profile {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    color: white;
                    font-size: 13px;
                }

                .profile i {
                    font-size: 25px;
                    color: #38bdf8;
                }

                .menu-toggle {
                    display: none;
                    color: white;
                    font-size: 22px;
                    cursor: pointer;
                }

                @media(max-width: 950px) {
                    .navbar { padding: 16px 5%; }
                    .menu-toggle { display: block; }

                    .nav-links {
                        position: absolute;
                        top: 100%;
                        left: 0;
                        width: 100%;
                        background: #14213d;
                        flex-direction: column;
                        gap: 0;
                        display: none;
                        text-align: center;
                    }

                    .nav-links.show { display: flex; }

                    .nav-links li {
                        width: 100%;
                        padding: 16px;
                        border-top: 1px solid #293955;
                    }

                    .profile span { display: none; }
                }
            `}</style>

            <nav className="navbar">
                <a href="#" className="logo">
                    MARS<span>TECH</span>
                </a>

                <ul className={`nav-links${isMenuOpen ? " show" : ""}`}>
                    <li>
                        <a href="#" className="active">
                            <i className="fa-solid fa-gauge"></i> Dashboard
                        </a>
                    </li>
                    <li>
                        <a href="#"><i className="fa-solid fa-user-graduate"></i> Students</a>
                    </li>
                    <li>
                        <a href="#"><i className="fa-solid fa-chalkboard-user"></i> Teachers</a>
                    </li>
                    <li>
                        <a href="#"><i className="fa-solid fa-book"></i> Courses</a>
                    </li>
                    <li>
                        <a href="#"><i className="fa-solid fa-calendar-check"></i> Attendance</a>
                    </li>
                    <li>
                        <a href="#"><i className="fa-solid fa-chart-line"></i> Reports</a>
                    </li>
                </ul>

                <div className="nav-icons">
                    <a href="#" title="Notifications">
                        <i className="fa-regular fa-bell"></i>
                    </a>
                    <a href="#" title="Settings">
                        <i className="fa-solid fa-gear"></i>
                    </a>
                    <div className="profile">
                        <i className="fa-solid fa-circle-user"></i>
                        <span>Admin</span>
                    </div>
                    <button
                        type="button"
                        className="menu-toggle"
                        aria-label="Toggle navigation"
                        aria-expanded={isMenuOpen}
                        onClick={() => setIsMenuOpen((open) => !open)}
                    >
                        <i className={`fa-solid ${isMenuOpen ? "fa-xmark" : "fa-bars"}`}></i>
                    </button>
                </div>
            </nav>
        </>
    );
}

export default Navbar;