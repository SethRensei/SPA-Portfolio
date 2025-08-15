import { Bug, Code } from 'lucide-react'

export const AboutSection = () => {
    return (
        <section id="about" className="py-24 px-4 relative">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                    About <span className="text-primary">Me</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h3 className="text-2xl font-semibold">Fullstack Developper & technology</h3>
                        <p className="text-muted-foreground">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis eaque magni expedita voluptatem animi ex odio ab blanditiis soluta labore? Similique dignissimos nobis earum nam odit saepe. Nam, tenetur praesentium?</p>
                        <p className="text-muted-foreground">Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus qui deleniti cum consequatur, repellat magnam numquam quaerat possimus.</p>
                        <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                            <a href="#contact" className="px-6 py-2 rounded-full bg-primary text-primary-foreground font-medium transition-all duration-300 hover:shadow-[0_0_10px_rgba(139, 93, 246, 0.5)] hover:scale-10s active:scale-95">Get In Contact Me</a>
                            <a href="#contact" className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300">Download Cv</a>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="group perspective w-full h-48">
                            <div className="relative w-full h-full transition-transform duration-700 transform-style:preserve-3d">
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-5 to-indigo-600 text-white rounded-xl flex flex-col justify-center items-center px-4 backface-hidden">
                                    <Code className='w-8 h-8 mb-2' />
                                    <h4 className="text-lg font-bold">Fullstack Development</h4>
                                </div>
                            </div>
                        </div>
                        <div className="group perspective w-full h-48">
                            <div className="relative w-full h-full transition-transform duration-700 transform-style:preserve-3d">
                                <div className="absolute inset-0 bg-gradient-to-r from-purple-5 to-pink-600 text-white rounded-xl flex flex-col justify-center items-center px-4 backface-hidden">
                                    <Bug className='w-8 h-8 mb-2' />
                                    <h4 className="text-lg font-bold">Solve Bug</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}