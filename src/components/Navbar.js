
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav>
            <Link to="/">Funngro</Link>
            <ul>
                <li>
                    <Link to="/">Company</Link>
                </li>
                <li>
                    <Link to="/teen">Teen</Link>
                </li>
            </ul>
        </nav>
    );
};

export default Navbar;
