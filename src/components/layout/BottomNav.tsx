import { NavLink } from "react-router-dom";
import { Compass, MessageCircle, Heart, User } from "lucide-react";

const navLinks = [
  { to: "/discover", icon: Compass, label: "Discover" },
  { to: "/matches", icon: Heart, label: "Matches" },
  { to: "/chat", icon: MessageCircle, label: "Chat" },
  { to: "/profile", icon: User, label: "Profile" },
];

const BottomNav = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-charcoal-light border-t border-charcoal flex justify-around items-center">
      {navLinks.map(({ to, icon: Icon, label }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center w-full h-full transition-colors duration-250 ${
              isActive ? "text-accent" : "text-gray-400"
            }`
          }
        >
          <Icon size={24} />
          <span className="text-xs mt-1">{label}</span>
        </NavLink>
      ))}
    </nav>
  );
};

export default BottomNav;