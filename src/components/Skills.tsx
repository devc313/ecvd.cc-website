import { motion } from 'framer-motion';

const Skills = () => {
    const skills = [
        { name: 'C++', level: 90 },
        { name: 'C#', level: 30 },
        { name: 'Python', level: 80 },
        { name: 'PHP', level: 75 },
        { name: 'JavaScript', level: 70 },
        { name: 'React', level: 65 },
        { name: 'Reverse Engineering', level: 60 },
        { name: 'Assembly', level: 10 },
    ];

    return (
        <section id="skills" className="py-20 bg-background/50 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Skills & Technologies</h2>
                    <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-white/5 rounded-lg p-6 border border-white/10"
                        >
                            <div className="flex justify-between mb-2">
                                <span className="font-medium text-gray-200">{skill.name}</span>
                                <span className="text-gray-400">{skill.level}%</span>
                            </div>
                            <div className="w-full bg-gray-700 rounded-full h-2.5 overflow-hidden">
                                <motion.div
                                    className="bg-primary h-2.5 rounded-full"
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${skill.level}%` }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1, delay: 0.5 }}
                                />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
