import React from 'react'
import work from '../../assets/work.png'

const About = () => {
    return (
        <div>

            <div>
                <div>
                    <pre>
                        {`
            Hi everyone! I'm Gurpreet kaur from Amritsar, India.

            I'have recently completed my training as a React.js Front End Developer
                                   at Redsky Advance Solutions.

            I hold an Bachelor's in CSE (BTECH CSE)from khalsa College of Engineering and Technology.
            
            Outside of coding, I love engaging in activities that keep me creative and inspired:

            Playing Games 🎮
            Watching Experienced Developer's Tech podcasts ✍️
            Traveling and Exploring New Places 🌍
            `}


                    </pre>

                    <pre>
                        {
                            `
                "Strive to build things that make a
                      difference!"
                      --Gurpreet 
                `
                        }

                    </pre>



                </div>
                <div>

                    <img src={work} alt='Work' />

                </div>

            </div>


            <h1>Professional Skillset</h1>
            <button>HTML</button>
            <button>CSS</button>
            <button>Tailwind</button>
            <br />
            <br />
            <button>React.js</button>
            <button>GIT & GITHUB</button>
            <button>Figma</button>



        </div>
    )
}

export default About;
