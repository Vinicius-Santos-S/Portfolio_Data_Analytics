import "../../Style/Especific Components/projectCard.scss"
import { motion, useInView} from "motion/react"
import { isMobile } from 'react-device-detect';
import { useState, useRef  } from "react"
import OpenInNewIcon from "../../assets/open_in_new.svg?react";


// Calculando o contraste de cores para o texto baseado na cor de fundo
function getContrastColor(backgroundcolor) {
    const hex = backgroundcolor.replace('#', '');

    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);

    const luminance = (0.299 * r + 0.587 * g + 0.114 * b);

    return luminance > 128 ? '#1E1F1D' : '#E5E9DB';
}

function ProjectCard({ id, dataTunnel }) {
    const ref = useRef(null)
    const isInView = useInView(ref, {margin: "-300px" })
    const [isHovered, setIsHovered] = useState(false);

    return (
        <motion.a
            layout
            ref={ref} 
            href={dataTunnel.link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="project-card-container"
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{  opacity: 1, scale: isHovered ? 1.05 : 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            style={{
                backgroundImage: `url(${dataTunnel.image})`,
            }}
        >
            <motion.div 
                className="project-card-content"
                animate={{ opacity: 
                    isInView && isMobile || !isMobile && isHovered ? 1 : 0 }}
            >
                <div className="project-card-info">
                    <div className="project-card-header">
                        <h2>{dataTunnel.name}</h2>
                        <OpenInNewIcon
                            className="open-in-new-icon"
                        />
                    </div>
                    <p>{dataTunnel.description}</p>
                    <ul>     
                        {dataTunnel.technologies.map((tech, index) => (
                            <li 
                                key={index}
                                style={{
                                    color: getContrastColor(tech.techColor),
                                    backgroundColor: tech.techColor
                                }}
                            >
                                {tech.techName}
                            </li>
                        ))}
                    </ul>
                </div>
            </motion.div>
        </motion.a>
    )
}
export default ProjectCard