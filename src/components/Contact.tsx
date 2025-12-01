
import { motion } from 'framer-motion';
import { Mail, MessageSquare, Send, Youtube } from 'lucide-react';

const Contact = () => {
    const contacts = [
        {
            name: 'Email',
            value: 'contact@ecvd.cc',
            href: 'mailto:contact@ecvd.cc',
            icon: Mail,
            color: 'text-red-500',
        },
        {
            name: 'Discord',
            value: 'ecvdxd98',
            href: 'https://discord.gg/ciaey',
            icon: MessageSquare,
            color: 'text-indigo-500',
        },
        {
            name: 'Telegram',
            value: '@ecvd1669',
            href: 'https://t.me/ecvd1669',
            icon: Send,
            color: 'text-blue-400',
        },
        {
            name: 'YouTube',
            value: '@ecvd',
            href: 'https://youtube.com/@ecvd',
            icon: Youtube,
            color: 'text-red-600',
        },
    ];

    return (
        <section id="contact" className="py-20 bg-background relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
                    <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {contacts.map((contact, index) => (
                        <motion.a
                            key={contact.name}
                            href={contact.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3, delay: index * 0.1 }}
                            whileHover={{ scale: 1.05 }}
                            className="flex flex-col items-center p-6 bg-white/5 rounded-xl border border-white/10 hover:border-primary/50 transition-colors group"
                        >
                            <div className={`p-4 rounded-full bg-white/5 mb-4 ${contact.color} group-hover:bg-white/10 transition-colors`}>
                                <contact.icon className="w-8 h-8" />
                            </div>
                            <h3 className="font-semibold text-lg mb-1">{contact.name}</h3>
                            <p className="text-gray-400 text-sm">{contact.value}</p>
                        </motion.a>
                    ))}
                </div>

                <footer className="mt-20 pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
                    <p>© {new Date().getFullYear()} ECVD. All Rights Reserved.</p>
                </footer>
            </div>
        </section>
    );
};

export default Contact;
