import { useLocation } from "wouter";
import { Bed, Home, TrendingUp, Sun } from "lucide-react";

const QuickActions = () => {
  const [, setLocation] = useLocation();

  const actions = [
    {
      icon: Bed,
      label: "Start Bedtime Routine",
      color: "sleep-blue",
      href: "/schedule",
    },
    {
      icon: Home,
      label: "Check Environment",
      color: "sleep-teal",
      href: "/environment",
    },
    {
      icon: TrendingUp,
      label: "Log Sleep",
      color: "sleep-success",
      href: "/tracking",
    },
    {
      icon: Sun,
      label: "Morning Routine",
      color: "sleep-warning",
      href: "/morning-routine",
    },
  ];

  return (
    <section>
      <h3 className="text-2xl font-bold text-sleep-text mb-6">Quick Actions</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {actions.map((action) => (
          <button
            key={action.label}
            onClick={() => setLocation(action.href)}
            className="bg-sleep-card rounded-xl p-4 border border-sleep-border hover:border-sleep-blue transition-all hover:scale-105 text-center group"
          >
            <div className={`w-12 h-12 bg-${action.color}/20 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-${action.color}/30 transition-colors`}>
              <action.icon className={`text-${action.color} text-xl`} />
            </div>
            <span className="text-sleep-text font-medium">{action.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
};

export default QuickActions;