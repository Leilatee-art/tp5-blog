import React from 'react';
import { useNavigate } from 'react-router-dom';

function About() {
    const navigate = useNavigate();

    function Retour() {
        navigate('/');
    }

    return (
        <div>
            <h1>À Propos</h1>
            <button onClick={Retour}>Retour</button>
        </div>
    );
}

export default About;