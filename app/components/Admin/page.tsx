"use client";
import React, { useState } from 'react';
import { 
  Home,
  LayoutDashboard, 
  Users, 
  Settings, 
  LogOut, 
  Bell, 
  Search, 
  Menu, 
  X, 
  MoreHorizontal, 
  CreditCard,
  DollarSign,
  Activity,
  Package,
  Zap,
  FileText,
  CheckCircle2
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

/**
 * MOCK DATA
 */
const salesData = [
  { name: 'Jan', total: 4500 },
  { name: 'Feb', total: 3200 },
  { name: 'Mar', total: 6000 },
  { name: 'Apr', total: 4800 },
  { name: 'May', total: 7200 },
  { name: 'Jun', total: 5500 },
];

const usersData = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', status: 'Active' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'Editor', status: 'Active' },
  { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', role: 'Viewer', status: 'Inactive' },
  { id: 4, name: 'Diana Prince', email: 'diana@example.com', role: 'Admin', status: 'Active' },
  { id: 5, name: 'Evan Wright', email: 'evan@example.com', role: 'Editor', status: 'Active' },
];

/**
 * SHADCN-UI STYLE PRIMITIVES (Mocking the component library)
 */
const Card = ({ children, className = "" }) => (
  <div className={`rounded-xl border bg-card text-card-foreground shadow-sm bg-white ${className}`}>
    {children}
  </div>
);

const CardHeader = ({ children, className = "" }) => (
  <div className={`flex flex-col space-y-1.5 p-6 ${className}`}>{children}</div>
);

const CardTitle = ({ children, className = "" }) => (
  <h3 className={`font-semibold leading-none tracking-tight ${className}`}>{children}</h3>
);

const CardContent = ({ children, className = "" }) => (
  <div className={`p-6 pt-0 ${className}`}>{children}</div>
);

const CardDescription = ({ children, className = "" }) => (
  <p className={`text-sm text-muted-foreground text-slate-500 ${className}`}>{children}</p>
);

const Button = ({ children, variant = "default", size = "default", className = "", onClick, icon: Icon }) => {
  const baseStyles = "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50";
  
  const variants = {
    default: "bg-slate-900 text-white hover:bg-slate-900/90 shadow",
    outline: "border border-input bg-transparent shadow-sm hover:bg-slate-100 hover:text-slate-900",
    ghost: "hover:bg-slate-100 hover:text-slate-900",
    secondary: "bg-slate-100 text-slate-900 shadow-sm hover:bg-slate-100/80",
    destructive: "bg-red-500 text-white hover:bg-red-500/90 shadow-sm",
  };

  const sizes = {
    default: "h-9 px-4 py-2",
    sm: "h-8 rounded-md px-3 text-xs",
    icon: "h-9 w-9",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={onClick}
    >
      {Icon && <Icon className="mr-2 h-4 w-4" />}
      {children}
    </button>
  );
};

const Input = ({ className = "", ...props }) => (
  <input
    className={`flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    {...props}
  />
);

const Badge = ({ children, variant = "default" }) => {
  const variants = {
    default: "border-transparent bg-slate-900 text-white hover:bg-slate-900/80",
    secondary: "border-transparent bg-slate-100 text-slate-900 hover:bg-slate-100/80",
    destructive: "border-transparent bg-red-500 text-white shadow hover:bg-red-500/80",
    outline: "text-foreground",
    success: "border-transparent bg-green-500 text-white shadow hover:bg-green-600",
  };
  return (
    <div className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${variants[variant]}`}>
      {children}
    </div>
  );
};

/**
 * PAGE COMPONENTS
 */

const HomePage = ({ onNavigate }) => {
  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <section className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
           <h2 className="text-3xl font-bold tracking-tight">Welcome back, Admin</h2>
           <p className="text-slate-500">Here's what's happening with your projects today.</p>
        </div>
        <div className="flex items-center gap-2">
           <Button variant="outline">Feedback</Button>
           <Button>Download Report</Button>
        </div>
      </section>

      {/* Quick Stats / Highlights */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-slate-900 text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-yellow-400" />
              Quick Action
            </CardTitle>
            <CardDescription className="text-slate-300">
              Deploy your latest build to production.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="secondary" className="w-full">Deploy Now</Button>
          </CardContent>
        </Card>

        <Card>
           <CardHeader>
             <CardTitle className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-slate-500" />
                Documentation
             </CardTitle>
             <CardDescription>
                Read the latest guides and integration notes.
             </CardDescription>
           </CardHeader>
           <CardContent>
             <Button variant="outline" className="w-full">View Docs</Button>
           </CardContent>
        </Card>

        <Card>
           <CardHeader>
             <CardTitle className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-green-500" />
                System Status
             </CardTitle>
             <CardDescription>
                All systems are operational.
             </CardDescription>
           </CardHeader>
           <CardContent>
              <div className="flex items-center gap-2 text-sm font-medium text-green-600">
                 <div className="h-2 w-2 rounded-full bg-green-500"></div>
                 99.9% Uptime
              </div>
           </CardContent>
        </Card>
      </div>

      {/* Getting Started List */}
      <Card>
        <CardHeader>
          <CardTitle>Getting Started</CardTitle>
          <CardDescription>Follow these steps to configure your dashboard.</CardDescription>
        </CardHeader>
        <CardContent>
           <div className="space-y-4">
              <div className="flex items-start gap-4 p-3 rounded-lg border bg-slate-50/50">
                 <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5" />
                 <div>
                    <h4 className="font-medium">Create your account</h4>
                    <p className="text-sm text-slate-500">You have successfully set up your admin profile.</p>
                 </div>
              </div>
              <div className="flex items-start gap-4 p-3 rounded-lg border bg-slate-50/50">
                 <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5" />
                 <div>
                    <h4 className="font-medium">Connect your database</h4>
                    <p className="text-sm text-slate-500">Primary database connection established.</p>
                 </div>
              </div>
              <div className="flex items-start gap-4 p-3 rounded-lg border border-dashed">
                 <div className="h-5 w-5 rounded-full border-2 border-slate-300 flex items-center justify-center text-[10px] font-bold text-slate-400">3</div>
                 <div>
                    <h4 className="font-medium text-slate-900">Invite team members</h4>
                    <p className="text-sm text-slate-500 mb-2">Start collaborating by adding your team.</p>
                    <Button size="sm" onClick={() => onNavigate('customers')}>Add Members</Button>
                 </div>
              </div>
           </div>
        </CardContent>
      </Card>
    </div>
  )
}

const DashboardOverview = () => {
  return (
    <div className="space-y-4">
      {/* Stats Row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$45,231.89</div>
            <p className="text-xs text-muted-foreground text-slate-500">+20.1% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Subscriptions</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+2350</div>
            <p className="text-xs text-muted-foreground text-slate-500">+180.1% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sales</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+12,234</div>
            <p className="text-xs text-muted-foreground text-slate-500">+19% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Now</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+573</div>
            <p className="text-xs text-muted-foreground text-slate-500">+201 since last hour</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts & Recent Sales */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Overview</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                  <XAxis 
                    dataKey="name" 
                    stroke="#888888" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <YAxis 
                    stroke="#888888" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                    tickFormatter={(value) => `$${value}`} 
                  />
                  <Tooltip 
                    cursor={{fill: '#f3f4f6'}}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="total" fill="#0f172a" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Recent Sales</CardTitle>
            <p className="text-sm text-slate-500">You made 265 sales this month.</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center">
                  <div className="h-9 w-9 rounded-full bg-slate-100 flex items-center justify-center">
                    <span className="text-xs font-medium">OM</span>
                  </div>
                  <div className="ml-4 space-y-1">
                    <p className="text-sm font-medium leading-none">Olivia Martin</p>
                    <p className="text-sm text-muted-foreground text-slate-500">olivia.martin@email.com</p>
                  </div>
                  <div className="ml-auto font-medium">+$1,999.00</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const CustomersPage = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Customers</CardTitle>
        <p className="text-sm text-slate-500">Manage your user base and permissions.</p>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-medium">
              <tr>
                <th className="h-12 px-4 align-middle">Name</th>
                <th className="h-12 px-4 align-middle">Email</th>
                <th className="h-12 px-4 align-middle">Role</th>
                <th className="h-12 px-4 align-middle">Status</th>
                <th className="h-12 px-4 align-middle text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {usersData.map((user) => (
                <tr key={user.id} className="border-b transition-colors hover:bg-slate-50/50 data-[state=selected]:bg-slate-50">
                  <td className="p-4 align-middle font-medium">{user.name}</td>
                  <td className="p-4 align-middle text-slate-500">{user.email}</td>
                  <td className="p-4 align-middle">{user.role}</td>
                  <td className="p-4 align-middle">
                    <Badge variant={user.status === 'Active' ? 'default' : 'secondary'}>
                      {user.status}
                    </Badge>
                  </td>
                  <td className="p-4 align-middle text-right">
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};

const SettingsPage = () => {
  return (
    <div className="max-w-2xl space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Profile Settings</CardTitle>
          <p className="text-sm text-slate-500">Update your account information.</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none">Username</label>
            <Input defaultValue="admin_user" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none">Email</label>
            <Input defaultValue="admin@company.com" />
          </div>
          <Button>Save Changes</Button>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="space-y-0.5">
              <label className="text-base font-medium">Communication emails</label>
              <p className="text-sm text-slate-500">Receive emails about your account activity.</p>
            </div>
            <div className="h-6 w-11 rounded-full bg-slate-900 relative">
               <div className="absolute right-1 top-1 h-4 w-4 rounded-full bg-white shadow-sm"></div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

/**
 * MAIN APP COMPONENT
 */
export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const NavItem = ({ id, icon: Icon, label }) => (
    <button
      onClick={() => {
        setActiveTab(id);
        setIsMobileMenuOpen(false);
      }}
      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
        activeTab === id 
          ? 'bg-slate-100 text-slate-900' 
          : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
      }`}
    >
      <Icon className="h-4 w-4" />
      <span>{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900">
      
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex w-64 flex-col border-r bg-white">
        <div className="p-6 border-b flex items-center space-x-2">
          <div className="h-6 w-6 bg-slate-900 rounded-md flex items-center justify-center">
            <span className="text-white font-bold text-xs">A</span>
          </div>
          <span className="font-bold text-lg tracking-tight">Acme Admin</span>
        </div>
        <div className="flex-1 overflow-auto py-4">
          <nav className="grid items-start px-4 text-sm font-medium space-y-1">
            <NavItem id="home" icon={Home} label="Home" />
            <NavItem id="dashboard" icon={LayoutDashboard} label="Dashboard" />
            <NavItem id="customers" icon={Users} label="Customers" />
            <NavItem id="products" icon={Package} label="Products" />
            <NavItem id="settings" icon={Settings} label="Settings" />
          </nav>
        </div>
        <div className="p-4 border-t">
          <div className="flex items-center gap-3 p-2 rounded-md hover:bg-slate-50 cursor-pointer">
             <div className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center">
                <Users className="h-4 w-4 text-slate-500" />
             </div>
             <div className="text-sm">
                <p className="font-medium">Jane Doe</p>
                <p className="text-xs text-slate-500">Admin</p>
             </div>
          </div>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 md:hidden" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="fixed inset-y-0 left-0 z-50 w-3/4 max-w-sm bg-white p-6 shadow-lg animate-in slide-in-from-left">
            <div className="flex items-center justify-between mb-8">
              <span className="font-bold text-lg">Acme Admin</span>
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X className="h-6 w-6" />
              </button>
            </div>
            <nav className="space-y-2">
              <NavItem id="home" icon={Home} label="Home" />
              <NavItem id="dashboard" icon={LayoutDashboard} label="Dashboard" />
              <NavItem id="customers" icon={Users} label="Customers" />
              <NavItem id="settings" icon={Settings} label="Settings" />
            </nav>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b bg-white flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-4">
            <button className="md:hidden" onClick={() => setIsMobileMenuOpen(true)}>
              <Menu className="h-6 w-6 text-slate-500" />
            </button>
            <div className="relative w-full max-w-sm hidden md:block">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
              <Input className="pl-9 w-[300px]" placeholder="Search..." />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5 text-slate-500" />
              <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full border-2 border-white"></span>
            </Button>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            {activeTab !== 'home' && (
              <div className="flex items-center justify-between space-y-2">
                <h2 className="text-3xl font-bold tracking-tight capitalize">{activeTab}</h2>
                <div className="flex items-center space-x-2">
                  <Button variant="outline">Download</Button>
                  <Button>
                    <span className="mr-2">+</span>
                    New Entry
                  </Button>
                </div>
              </div>
            )}

            {activeTab === 'home' && <HomePage onNavigate={setActiveTab} />}
            {activeTab === 'dashboard' && <DashboardOverview />}
            {activeTab === 'customers' && <CustomersPage />}
            {activeTab === 'products' && (
              <div className="flex flex-col items-center justify-center h-[400px] text-slate-500 border-2 border-dashed rounded-lg">
                <Package className="h-10 w-10 mb-4 opacity-50" />
                <p>Product management interface coming soon.</p>
              </div>
            )}
            {activeTab === 'settings' && <SettingsPage />}
          </div>
        </div>
      </main>
    </div>
  );
}