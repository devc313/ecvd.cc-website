
import { motion } from 'framer-motion';
import { ExternalLink, Globe, ShoppingCart, Layout } from 'lucide-react';

const WebProjects = () => {
    const projects = [
        {
            title: 'AnkaMacro',
            description: 'A premium platform for specialized macro software, featuring clean UI design and intuitive user experience.',
            tags: ['React', 'E-commerce', 'UI/UX'],
            icon: Layout,
            link: 'https://ankamacro.com',
        },
        {
            title: 'Gürkan Giray',
            description: 'Corporate identity website for a social media expert with multi-language support and modern UI elements.',
            tags: ['Next.js', 'Corporate', 'Multi-lang'],
            icon: Globe,
            link: 'https://gurkangiray.com',
        },
        {
            title: 'CIAEY.CC',
            description: 'E-commerce platform for gaming software with secure payment processing and digital product delivery.',
            tags: ['PHP', 'MySQL', 'Payment Gateway'],
            icon: ShoppingCart,
            link: 'https://ciaey.cc',
        },
        {
            title: 'ECVD.CC',
            description: 'Personal portfolio website showcasing software development skills with dark/light theme and responsive design.',
            tags: ['React', 'Tailwind', 'Portfolio'],
            icon: Layout,
            link: 'https://ecvd.cc',
        },
    ];

    return (
        <section id="web-projects" className="py-20 bg-background/50 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Web Projects</h2>
                    <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
                    <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                        Modern websites designed with cutting-edge technologies and clean UI principles.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative overflow-hidden rounded-xl bg-white/5 border border-white/10 hover:border-primary/50 transition-all"
                        >
                            <div className="p-8">
                                <div className="flex items-center justify-between mb-6">
                                    <div className="p-3 rounded-lg bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                                        <project.icon className="w-6 h-6" />
                                    </div>
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-sm font-medium text-primary hover:text-white transition-colors"
                                    >
                                        Visit Website <ExternalLink className="w-4 h-4" />
                                    </a>
                                </div>

                                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                                <p className="text-gray-400 mb-6 leading-relaxed">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 text-gray-300 border border-white/10"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WebProjects;
