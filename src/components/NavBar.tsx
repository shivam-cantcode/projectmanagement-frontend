import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LayoutDashboard, LogOut, User, FolderKanban, Menu, X } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from "./ui/NavigationMenu";
import { ScrollArea } from "./ui/ScrollArea";

export default function NavBar() {
  const { user, logout, isLoading } = useAuth();
  const [loggingOut, setLoggingOut] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
      navigate("/login");
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <nav className="bg-white/80 backdrop-blur-xl border-b border-gray-200/60 sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-sm shadow-blue-500/20 group-hover:shadow-md group-hover:shadow-blue-500/30 transition-shadow">
            <FolderKanban className="w-5 h-5 text-white" />
          </div>
          <span className="text-sm font-semibold text-gray-800 hidden sm:inline tracking-tight">
            Project Manager
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-2">
          {isLoading ? (
            <span className="text-gray-400 text-sm animate-pulse">Loading...</span>
          ) : user ? (
            <>
              {/* Navigation Menu */}
              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <Link
                      to="/projects"
                      className="inline-flex h-9 items-center justify-center rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
                    >
                      <LayoutDashboard className="w-4 h-4 mr-1.5" />
                      Dashboard
                    </Link>
                  </NavigationMenuItem>

                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="rounded-lg text-gray-600 hover:text-gray-900 bg-transparent hover:bg-gray-100 h-9">
                      <User className="w-4 h-4 mr-1.5" />
                      {user.username || user.email}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ScrollArea className="w-56">
                        <div className="p-1">
                          <div className="px-3 py-2 border-b border-gray-100 mb-1">
                            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Account</p>
                            <p className="text-sm font-medium text-gray-900 mt-0.5 truncate">{user.email}</p>
                          </div>
                          <NavigationMenuLink asChild>
                            <Link
                              to="/projects"
                              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors"
                            >
                              <FolderKanban className="w-4 h-4 text-gray-400" />
                              My Projects
                            </Link>
                          </NavigationMenuLink>
                          <button
                            onClick={handleLogout}
                            disabled={loggingOut}
                            className="w-full flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors disabled:opacity-50"
                          >
                            <LogOut className="w-4 h-4" />
                            {loggingOut ? "Logging out..." : "Sign out"}
                          </button>
                        </div>
                      </ScrollArea>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="inline-flex h-9 items-center px-4 text-sm font-medium text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Log in
              </Link>
              <Link
                to="/register"
                className="inline-flex h-9 items-center px-4 text-sm font-medium text-white bg-gradient-to-b from-gray-700 to-gray-900 rounded-lg hover:brightness-110 transition shadow-sm"
              >
                Sign up
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-600"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white/95 backdrop-blur-xl">
          <div className="max-w-6xl mx-auto px-4 py-3 space-y-1">
            {isLoading ? (
              <span className="text-gray-400 text-sm animate-pulse block py-2">Loading...</span>
            ) : user ? (
              <>
                <div className="px-3 py-2 border-b border-gray-100 mb-2">
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Signed in as</p>
                  <p className="text-sm font-medium text-gray-900 mt-0.5">{user.username || user.email}</p>
                </div>
                <Link
                  to="/projects"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  <LayoutDashboard className="w-4 h-4 text-gray-400" />
                  Dashboard
                </Link>
                <Link
                  to="/projects"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  <FolderKanban className="w-4 h-4 text-gray-400" />
                  My Projects
                </Link>
                <button
                  onClick={() => { handleLogout(); setMobileOpen(false); }}
                  disabled={loggingOut}
                  className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50"
                >
                  <LogOut className="w-4 h-4" />
                  {loggingOut ? "Logging out..." : "Sign out"}
                </button>
              </>
            ) : (
              <div className="flex flex-col gap-2 py-1">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="block text-center px-4 py-2.5 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="block text-center px-4 py-2.5 text-sm font-medium text-white bg-gradient-to-b from-gray-700 to-gray-900 rounded-lg hover:brightness-110 transition shadow-sm"
                >
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
