import { Link, useLocation } from "wouter";
import { Moon, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const Navigation = () => {
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "Dashboard", path: "/" },
    { href: "/schedule", label: "Schedule", path: "/schedule" },
    { href: "/environment", label: "Environment", path: "/environment" },
    { href: "/tracking", label: "Tracking", path: "/tracking" },
    { href: "/morning-routine", label: "Morning", path: "/morning-routine" },
  ];

  const isActive = (path: string) => {
    if (path === "/") return location === "/";
    return location.startsWith(path);
  };

  return (
    <header className="bg-sleep-card border-b border-sleep-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 sleep-gradient rounded-xl flex items-center justify-center">
              <Moon className="text-white text-lg" />
            </div>
            <h1 className="text-xl font-semibold text-sleep-text">SleepWell</h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.href}
                className={`font-medium transition-colors ${
                  isActive(item.path)
                    ? "text-sleep-blue"
                    : "text-sleep-light-gray hover:text-sleep-text"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile Navigation */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-sleep-card border-sleep-border">
              <nav className="flex flex-col space-y-4 mt-8">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    href={item.href}
                    className={`font-medium transition-colors ${
                      isActive(item.path)
                        ? "text-sleep-blue"
                        : "text-sleep-light-gray hover:text-sleep-text"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Navigation;