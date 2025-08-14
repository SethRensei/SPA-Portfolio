import { useEffect, useState } from "react"

export const BackgroundAnimations = () => {
    
    const [starts, setStarts] = useState([]);

    useEffect(() => {
        generateStartAnimation();
    }, [])
    const generateStartAnimation = () => {
        const countStarts = Math.floor((window.innerWidth * window.innerHeight) / 1000);
        const neonColors = ['#ffffff', 'rgb(19, 0, 247)', '#ffffff', 'rgb(254, 6, 110)', '#ffffff'];

        const newStarts = [];
        for (let i = 0; i < countStarts; i++) {
            const color = neonColors[Math.floor(Math.random() * neonColors.length)];
            newStarts.push({
                id: i,
                size: Math.random() * 3 + 1,
                x: Math.random() * 100,
                y: Math.random() * 100,
                opacity: Math.random() * 0.4 + 0.3,
                animationDuration: Math.random() * 5 + 1,
                color: color,
            })
        }

        setStarts(newStarts);
    }
    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
            {starts.map((item) => (
                <div
                    key={item.id}
                    className="absolute rounded-full animate-float"
                    style={{
                        width: `${item.size}px`,
                        height: `${item.size}px`,
                        left: `${item.x}%`,
                        top: `${item.y}%`,
                        opacity: `${item.opacity}`,
                        background: `${item.color}`,
                        animationDuration: `${item.animationDuration}`,
                        animationDelay: `${Math.random() * 2}s`
                    }}
                ></div>
            ))}
        </div>
    )
}