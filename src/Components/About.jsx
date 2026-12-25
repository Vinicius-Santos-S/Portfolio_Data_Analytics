import { motion } from "motion/react"
import { useQuery } from "@tanstack/react-query"
import { NavLink } from "react-router";
import getData from "../../firebase"
import "../Style/About.scss"

const tempCertificate = [
    {
        name : "shitBI",
        img : "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/New_Power_BI_Logo.svg/960px-New_Power_BI_Logo.svg.png?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=thumbnail",
        link : ""
    },
    {
        name : "shitBI",
        img : "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/New_Power_BI_Logo.svg/960px-New_Power_BI_Logo.svg.png?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=thumbnail",
        link : ""
    }
]

function About() {
    const {isPending, isError, data } = useQuery({    
        queryKey: ["certificatesData"], 
        queryFn: () => getData("certificates")
    })

    if (isPending) {
        return <span>Loading...</span>
    }

    if (isError) {
        return <span>Error: {isError.message}</span>
    }
    
    return (
        <motion.div 
            className="about-container routePage"
            id="about"
            key="about"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <div className="about-header">
                <div className="about-content">
                    <p className="my-name"> My name is:</p>
                    <h1>Vinicius Santos Silva</h1>
                    <div className="mobile-image"/>
                    <div className="about-text">
                        <p>I am a Data Science student at FIAP with a strong interest in data analysis and problem solving. I am developing skills in data collection, cleaning, analysis, and visualization to transform raw data into meaningful insights that support decision-making.</p>
                        <p>I have experience working with data manipulation, reports, and dashboards, and I enjoy exploring data to identify patterns and opportunities. I am continuously improving my knowledge in statistics, programming, and data analytics, applying what I learn through practical projects.</p>
                        <p>I am motivated by challenges and always looking to grow professionally in the field of Data Science and Analytics.</p>                  
                    </div>
                </div>
                <div className="desktop-image"/>
            </div>
            <hr />
            <div className="about-certificates">
                <h1>My certificates</h1>
                <ul
                    className="certificate-table"   
                >
                    {data.map((item) => (
                        <motion.li
                            key={item.id}
                            whileHover={{ scale: 1.05 }}
                        >
                            <a className="certificate-container" href={item.link} target={item.link} rel={item.link}>
                                <div
                                    className="certificate-img"
                                    style={{ backgroundImage: `url(${item.img})`}}
                                />
                                <p>{item.name}</p>
                            </a>
                        </motion.li>
                    ))}
                </ul>
                <NavLink className="projects-link-container" to="/projects" end>
                    <motion.div
                        className="projects-link"
                        whileHover={{
                            backgroundColor:"#d3d8c9",
                        }}
                    >
                        See my Projects
                    </motion.div>
                </NavLink>
            </div>
        </motion.div>
    )
}

export default About