import { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { FaBatteryFull, FaBatteryThreeQuarters, FaBatteryHalf, FaBatteryQuarter, FaBatteryEmpty } from "react-icons/fa";

function NavBar() {
    const [isOpen, setIsOpen] = useState(false);
    const [currentTime, setCurrentTime] = useState(new Date());
    const [batteryLevel, setBatteryLevel] = useState(null);
    const [isCharging, setIsCharging] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const navLinks = [
        { name: "Home", href: "#home" },
        { name: "About", href: "#about" },
        { name: "Resume", href: "#resume" },
        { name: "Projects", href: "#projects" },
        { name: "Contact", href: "#contact" },
    ];

    // Update clock every second
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    // Get battery status
    useEffect(() => {
        if ('getBattery' in navigator) {
            navigator.getBattery().then((battery) => {
                const updateBattery = () => {
                    setBatteryLevel(Math.round(battery.level * 100));
                    setIsCharging(battery.charging);
                };
                
                updateBattery();
                
                battery.addEventListener('levelchange', updateBattery);
                battery.addEventListener('chargingchange', updateBattery);
                
                return () => {
                    battery.removeEventListener('levelchange', updateBattery);
                    battery.removeEventListener('chargingchange', updateBattery);
                };
            }).catch(() => {
                // Fallback if battery API fails
                setBatteryLevel(85);
            });
        } else {
            // Fallback for browsers that don't support Battery API
            setBatteryLevel(85);
        }
    }, []);

    // Get battery icon based on level
    const getBatteryIcon = () => {
        if (batteryLevel === null) return <FaBatteryFull />;
        if (batteryLevel >= 75) return <FaBatteryFull />;
        if (batteryLevel >= 50) return <FaBatteryThreeQuarters />;
        if (batteryLevel >= 25) return <FaBatteryHalf />;
        if (batteryLevel >= 10) return <FaBatteryQuarter />;
        return <FaBatteryEmpty />;
    };

    // Format time
    const formattedTime = currentTime.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    });

    const formattedDate = currentTime.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric'
    });

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-md border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Desktop Menu - Left side */}
                    <div className="hidden md:flex items-center space-x-1">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="relative px-4 py-2 text-white/80 hover:text-white font-medium text-sm tracking-wide transition-all duration-300 group"
                            >
                                {link.name}
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-300"></span>
                            </a>
                        ))}
                    </div>

                    {/* Right side - Clock & Battery */}
                    <div className="hidden md:flex items-center space-x-6 text-white/80">
                        {/* Date */}
                        <span className="text-sm font-light tracking-wide">
                            {formattedDate}
                        </span>
                        
                        {/* Time */}
                        <span className="text-sm font-mono font-medium tracking-wider">
                            {formattedTime}
                        </span>
                        
                        {/* Battery */}
                        <div className="flex items-center space-x-2 text-sm">
                            <span className="text-white/60">
                                {getBatteryIcon()}
                            </span>
                            <span className="font-mono font-medium">
                                {batteryLevel !== null ? `${batteryLevel}%` : '--%'}
                            </span>
                            {isCharging && (
                                <span className="text-xs text-green-400 animate-pulse">⚡</span>
                            )}
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={toggleMenu}
                            className="text-white p-2 rounded-lg hover:bg-white/10 transition-colors duration-200"
                            aria-label="Toggle menu"
                        >
                            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div
                className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
            >
                <div className="px-4 pt-2 pb-4 space-y-1 bg-black/60 backdrop-blur-md border-t border-white/10">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className="block px-4 py-3 text-white/80 hover:text-white hover:bg-white/10 rounded-lg font-medium transition-all duration-200"
                        >
                            {link.name}
                        </a>
                    ))}
                    
                    {/* Mobile - Clock & Battery */}
                    <div className="flex items-center justify-between px-4 py-3 mt-2 border-t border-white/10">
                        <span className="text-white/60 text-sm font-mono">
                            {formattedTime}
                        </span>
                        <div className="flex items-center space-x-2 text-white/60 text-sm">
                            <span>{getBatteryIcon()}</span>
                            <span className="font-mono">
                                {batteryLevel !== null ? `${batteryLevel}%` : '--%'}
                            </span>
                            {isCharging && (
                                <span className="text-xs text-green-400 animate-pulse">⚡</span>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default NavBar;