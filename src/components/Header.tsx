import { Button } from "@/components/ui/button";
import { Wallet, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "@/assets/logo.png";

import { routes } from "../routes"; // relative path from components
import { useWallet } from "../hooks/use-wallet";


const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { account, connect, disconnect } = useWallet();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <div className="w-10 h-10 gradient-primary rounded-lg flex items-center justify-center">
            <img src={logo} alt="Logo" />
            {/* <span className="text-xl font-bold text-primary-foreground">A</span> */}
          </div>
          <span className="text-xl font-bold gradient-primary bg-clip-text text-transparent">
            Dynamic DApp
          </span>
        </Link>

        {/* Desktop Navigation generated from routes config */}
        <nav className="hidden md:flex items-center space-x-8">
          {routes
            .filter((r) => r.path !== "/")
            .map((r) => {
              const isActive = location.pathname === r.path;
              const base = isActive
                ? r.colorClass || "text-foreground"
                : `text-foreground hover:${r.colorClass || "text-foreground"}`;
              return (
                <Link key={r.path} to={r.path} className={`transition-smooth ${base}`}>
                  {r.name}
                </Link>
              );
            })}
        </nav>

        {/* Wallet / Menu area */}
        <div className="flex items-center space-x-4">
          <Button
            variant="wallet"
            size="lg"
            className="hidden md:flex"
            onClick={account ? disconnect : connect}
          >
            <Wallet className="w-4 h-4" />
            {account
              ? `${account.slice(0, 6)}...${account.slice(-4)}`
              : "Connect Wallet"}
          </Button>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-md border-b border-border">
          <nav className="container mx-auto px-4 py-4 space-y-4">
            {routes
              .filter((r) => r.path !== "/")
              .map((r) => {
                const isActive = location.pathname === r.path;
                const base = isActive
                  ? r.colorClass || "text-foreground"
                  : `text-foreground hover:${r.colorClass || "text-foreground"}`;
                return (
                  <Link
                    key={r.path}
                    to={r.path}
                    className={`block transition-smooth ${base}`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {r.name}
                  </Link>
                );
              })}
            <Button
              variant="wallet"
              size="lg"
              className="w-full mt-4"
              onClick={account ? disconnect : connect}
            >
              <Wallet className="w-4 h-4" />
              {account
                ? `${account.slice(0, 6)}...${account.slice(-4)}`
                : "Connect Wallet"}
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
