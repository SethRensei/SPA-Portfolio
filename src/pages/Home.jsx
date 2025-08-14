import { BackgroundAnimations } from "../Components/Background"
import { ThemeToggle } from "../Components/ThemeToggle"

export const Home = () => {
    return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
        {/* Theme Toggle */}
        <ThemeToggle />
        {/* Background Effect */}
        <BackgroundAnimations />
        {/* Navbar */}

        {/* Main Content */}

        {/* Footer */}
    </div>
    )
}