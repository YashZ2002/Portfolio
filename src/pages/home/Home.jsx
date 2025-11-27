import React from "react";
import Profile from "../../assets/photo.jpg"
import {Link} from 'react-router-dom';
import {FaArrowRight} from "react-icons/fa";
import "./home.css"
import Resume from "../../assets/Yash_Resume.pdf";

const Home = () => {
    return (
        <section className='home section grid'>
            <img src={Profile} alt='' className='home__img'/>

            <div className='home__content'>
                <div className={'home__data'}>
                    <h1 className={'home__title'}>
                        <span>Hello, I'm Yash Zaveri</span>
                        <h4>Software Engineer</h4>
                    </h1>
                    <p className={'home__description'}>
                       I’m a full-stack software engineer who enjoys transforming complex challenges into simple, elegant solutions. With a strong foundation across both front-end and back-end technologies, I focus on building intuitive user experiences and reliable, scalable systems. Explore my work and see how I turn ideas into impactful products through clean, thoughtful engineering.
                    </p>

                    <Link to='/about' className='button'>
                        More About Me
                        <span className={'button__icon'}><FaArrowRight/>
                        </span>
                    </Link>
                    <a
                        href={Resume}
                        className='button'
                        target='_blank'
                        rel='noreferrer'
                        style={{ marginLeft: "1rem", marginTop: "1rem", display: "inline-block" }}
                    >
                        View Resume
                        <span className={'button__icon'}>
                            <FaArrowRight/>
                        </span>
                    </a>
                </div>
            </div>

            <div className={'color__block'}>

            </div>
        </section>
    )

}

export default Home