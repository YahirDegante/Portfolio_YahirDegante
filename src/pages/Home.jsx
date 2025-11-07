import React from 'react'
import Hero from '../components/Hero';
import About from '../components/About';
import Skill from '../components/Skill';
import Projects from '../components/Projects';
import Work from '../components/Work';

export const Home = () => {
    return (
        <div>
            <Hero />
            <About />
            <Skill />
            <Projects />
            <Work />

        </div>

    )
}

export default Home;