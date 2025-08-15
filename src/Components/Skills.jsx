import { motion } from 'framer-motion';

export const Skills = () => {
    const skills = [
        { name: "HTML/CSS", level: 95, category:"frontend" },
        { name: "JavaScript", level: 90, category:"frontend" },
        { name: "React", level: 72, category:"frontend" },
        { name: "TypeScript", level: 66, category:"frontend" },
        
        // Backend
        { name: "PHP", level: 97, category: "backtend" },
        { name: "Symfony", level: 80, category: "backtend" },
        { name: "Python", level: 85, category: "backtend" },
        { name: "C#", level: 85, category: "backtend" },
        { name: "MySQL", level: 97, category: "backtend" },
        { name: "SQL Server", level: 80, category: "backtend" },
        // Tools
        { name: "Git/GitHub", level: 85, category: "tools" },
        { name: "Composer", level: 85, category: "tools" }
    ]
    const neonColor = ["#ff00cc", "#9966ff", "#fbe5dda4"]
    return (
        <section id="skills"className="py-24 px-4 relative">
            <div className="container mx-auto max-w-3xl">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                    My <span className="text-primary">Skills</span>
                </h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-10 place-items-center">
                {skills.map((skill, key) => {
                    const neon = neonColor[key % neonColor.length];
                    return (
                        <motion.div
                            key={key}
                            initial={{ opacity: 0, scale: 0.6 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: key * 0.08 }}
                            viewport={{ once: true }}
                            className="relative w-32 h-32 border-2 flex flex-col items-center justify-center"
                            style={{
                                borderColor: neon,
                                boxShadow: `0 0 10px 6px ${neon}`,
                                background: "transparent"
                            }}
                        >
                            <div className="text-2xl font-bold" style={{ color: neon }}>{skill.level}%</div>
                            <div className="text-sm mt-1 uppercase tracking-wide">{skill.name}</div>
                        </motion.div>
                    )
                })}
            </div>
        </section>
    )
}