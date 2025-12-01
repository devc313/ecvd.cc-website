
import { motion } from 'framer-motion';
import { User, Cpu, Globe } from 'lucide-react';

const About = () => {
    return (
        <section id="about" className="py-20 bg-background relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
                    <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <h3 className="text-2xl font-semibold mb-4 text-primary">Who am I?</h3>
                        <p className="text-gray-300 mb-6 leading-relaxed">
                            I am a self-taught software developer with a passion for programming and problem-solving.
                            Currently studying computer engineering, I focus on developing efficient software solutions
                            and exploring new technologies.
                        </p>
                        <p className="text-gray-300 mb-6 leading-relaxed">
                            Known in the CS 1.6 community for my contributions, I enjoy working on both game development
                            and web applications. I'm currently learning reverse-engineering and deepening my knowledge
                            in modern C++.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                    >
                        <div className="p-6 rounded-xl bg-white/5 border border-white/10 hover:border-primary/50 transition-colors">
                            <User className="w-8 h-8 text-primary mb-4" />
                            <h4 className="font-semibold mb-2">Developer</h4>
                            <p className="text-sm text-gray-400">Passionate about clean code and efficient algorithms.</p>
                        </div>
                        <div className="p-6 rounded-xl bg-white/5 border border-white/10 hover:border-primary/50 transition-colors">
                            <Cpu className="w-8 h-8 text-secondary mb-4" />
                            <h4 className="font-semibold mb-2">Reverse Engineer</h4>
                            <p className="text-sm text-gray-400">Analyzing and understanding low-level systems.</p>
                        </div>
                        <div className="p-6 rounded-xl bg-white/5 border border-white/10 hover:border-primary/50 transition-colors sm:col-span-2">
                            <Globe className="w-8 h-8 text-accent mb-4" />
                            <h4 className="font-semibold mb-2">Web Developer</h4>
                            <p className="text-sm text-gray-400">Creating modern and responsive web experiences.</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
