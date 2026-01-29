import { useState } from "react";
import { LayoutDashboard, Package, FolderTree, BarChart3, Settings, Menu, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import AdminDashboard from "@/components/admin/AdminDashboard";
import AdminProducts from "@/components/admin/AdminProducts";
import AdminCategories from "@/components/admin/AdminCategories";
import AdminAnalytics from "@/components/admin/AdminAnalytics";

const AdminLayout = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const { logout } = useAuth();

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "products", label: "Products", icon: Package },
    { id: "categories", label: "Categories", icon: FolderTree },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "products":
        return <AdminProducts />;
      case "categories":
        return <AdminCategories />;
      case "analytics":
        return <AdminAnalytics />;
      default:
        return <AdminDashboard />;
    }
  };

  const NavContent = () => (
    <nav className="flex flex-col h-full">
      <div className="p-6 border-b border-sidebar-border">
        <Link to="/">
          <span className="text-xl font-serif font-bold text-gradient-gold">
            AROMA
          </span>
          <span className="text-xs text-muted-foreground block mt-1">Admin Panel</span>
        </Link>
      </div>

      <div className="flex-1 p-4 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              activeTab === item.id
                ? "bg-sidebar-accent text-primary"
                : "text-sidebar-foreground hover:bg-sidebar-accent/50"
            }`}
          >
            <item.icon className="h-5 w-5" />
            {item.label}
          </button>
        ))}
      </div>

      <div className="p-4 border-t border-sidebar-border">
        <Link to="/">
          <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:text-foreground mb-2">
            <Settings className="h-5 w-5" />
            Back to Store
          </Button>
        </Link>
        <Button 
          variant="ghost" 
          className="w-full justify-start gap-3 text-destructive hover:text-destructive hover:bg-destructive/10"
          onClick={logout}
        >
          <LogOut className="h-5 w-5" />
          Sign Out
        </Button>
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen bg-background flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 bg-sidebar border-r border-sidebar-border">
        <NavContent />
      </aside>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-card border-b border-border">
        <div className="flex items-center justify-between p-4">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-64 bg-sidebar border-sidebar-border">
              <NavContent />
            </SheetContent>
          </Sheet>
          <span className="font-serif font-bold text-gradient-gold">AROMA Admin</span>
          <div className="w-10" />
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 lg:p-8 p-4 pt-20 lg:pt-8 overflow-auto">
        {renderContent()}
      </main>
    </div>
  );
};

export default AdminLayout;
