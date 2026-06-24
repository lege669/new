import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, Newspaper, Cpu, MessageSquare, 
  Trash2, Edit, Plus, LogOut, Link, Layers, Github, Save, CheckCircle, AlertTriangle, X
} from 'lucide-react';
import { safeFetch } from '../../utils';
import { Logo } from '../Logo';

interface AdminDashboardProps {
  user: any;
  onLogout: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState<'stats' | 'projects' | 'blog' | 'messages' | 'configs' | 'alerts'>('stats');
  const [loading, setLoading] = useState(true);

  // Core Arrays State
  const [projects, setProjects] = useState<any[]>([]);
  const [blogs, setBlogs] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [configs, setConfigs] = useState<any[]>([]);
  const [alerts, setAlerts] = useState<any[]>([]);

  // Modals & Forms State
  const [projectModal, setProjectModal] = useState(false);
  const [blogModal, setBlogModal] = useState(false);
  const [alertModal, setAlertModal] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  // Forms Binding State
  const [alertForm, setAlertForm] = useState({
    title: '',
    message: '',
    type: 'warning' as 'info' | 'warning' | 'danger',
    active: true
  });

  // Forms Binding State
  const [projectForm, setProjectForm] = useState({
    title: '',
    category: 'Full-Stack Development',
    description: '',
    image: '',
    technologies: '',
    githubUrl: '',
    demoUrl: ''
  });

  const [blogForm, setBlogForm] = useState({
    title: '',
    category: 'Full-Stack Development',
    content: '',
    image: ''
  });

  // Load Data
  const loadDatabase = useCallback(async () => {
    setLoading(true);
    try {
      const headers = { 
        'Authorization': 'Bearer admin_token_val_2026', 
        'x-admin-token': 'true' 
      };
      
      const [pData, bData, mData, cData, aData] = await Promise.all([
        safeFetch('/api/projects'),
        safeFetch('/api/blog'),
        safeFetch('/api/messages', { headers }),
        safeFetch('/api/users', { headers }),
        safeFetch('/api/alerts')
      ]);

      if (pData) setProjects(pData);
      if (bData) setBlogs(bData);
      if (mData) setMessages(mData);
      if (cData) setConfigs(cData);
      if (aData) setAlerts(aData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDatabase();
  }, [loadDatabase]);

  // --- Project CRUDs ---
  const handleOpenProjectModal = (proj?: any) => {
    if (proj) {
      setSelectedId(proj.id);
      setProjectForm({
        title: proj.title,
        category: proj.category,
        description: proj.description,
        image: proj.image,
        technologies: Array.isArray(proj.technologies) ? proj.technologies.join(', ') : proj.technologies,
        githubUrl: proj.githubUrl,
        demoUrl: proj.demoUrl
      });
    } else {
      setSelectedId(null);
      setProjectForm({
        title: '',
        category: 'Full-Stack Development',
        description: '',
        image: '',
        technologies: '',
        githubUrl: '',
        demoUrl: ''
      });
    }
    setProjectModal(true);
  };

  const handleProjectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const headers = { 
      'Content-Type': 'application/json', 
      'Authorization': 'Bearer admin_token_val_2026',
      'x-admin-token': 'true' 
    };

    const payload = {
      ...projectForm,
      technologies: projectForm.technologies.split(',').map(s => s.trim()).filter(Boolean)
    };

    try {
      let res;
      if (selectedId) {
        // Edit Mode
        res = await safeFetch(`/api/projects/${selectedId}`, {
          method: 'PATCH',
          headers,
          body: JSON.stringify(payload)
        });
      } else {
        // Add Mode
        res = await safeFetch('/api/projects', {
          method: 'POST',
          headers,
          body: JSON.stringify(payload)
        });
      }
      if (res && res.success) {
        setProjectModal(false);
        loadDatabase();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleProjectDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this project?")) return;
    try {
      await safeFetch(`/api/projects/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': 'Bearer x', 'x-admin-token': 'true' }
      });
      loadDatabase();
    } catch (err) {
      console.error(err);
    }
  };

  // --- Blog CRUDs ---
  const handleOpenBlogModal = (post?: any) => {
    if (post) {
      setSelectedId(post.id);
      setBlogForm({
        title: post.title,
        category: post.category,
        content: post.content,
        image: post.image
      });
    } else {
      setSelectedId(null);
      setBlogForm({
        title: '',
        category: 'Full-Stack Development',
        content: '',
        image: ''
      });
    }
    setBlogModal(true);
  };

  const handleBlogSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const headers = { 
      'Content-Type': 'application/json', 
      'Authorization': 'Bearer admin_token_val_2026',
      'x-admin-token': 'true' 
    };

    try {
      let res;
      if (selectedId) {
        res = await safeFetch(`/api/blog/${selectedId}`, {
          method: 'PATCH',
          headers,
          body: JSON.stringify(blogForm)
        });
      } else {
        res = await safeFetch('/api/blog', {
          method: 'POST',
          headers,
          body: JSON.stringify(blogForm)
        });
      }
      if (res && res.success) {
        setBlogModal(false);
        loadDatabase();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleBlogDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this blog?")) return;
    try {
      await safeFetch(`/api/blog/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': 'Bearer x', 'x-admin-token': 'true' }
      });
      loadDatabase();
    } catch (err) {
      console.error(err);
    }
  };

  // --- Messages Actions ---
  const handleMessageStatus = async (id: number, status: string) => {
    try {
      await safeFetch(`/api/messages/${id}`, {
        method: 'PATCH',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': 'Bearer x', 
          'x-admin-token': 'true' 
        },
        body: JSON.stringify({ status })
      });
      loadDatabase();
    } catch (err) {
      console.error(err);
    }
  };

  const handleMessageDelete = async (id: number) => {
    if (!confirm("Delete this message?")) return;
    try {
      await safeFetch(`/api/messages/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': 'Bearer x', 'x-admin-token': 'true' }
      });
      loadDatabase();
    } catch (err) {
      console.error(err);
    }
  };

  // --- Alert Actions ---
  const handleAlertSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const headers = { 
        'Content-Type': 'application/json',
        'Authorization': 'Bearer admin_token_val_2026', 
        'x-admin-token': 'true' 
      };
      
      if (selectedId) {
        await safeFetch(`/api/alerts/${selectedId}`, {
          method: 'PATCH',
          headers,
          body: JSON.stringify(alertForm)
        });
      } else {
        await safeFetch('/api/alerts', {
          method: 'POST',
          headers,
          body: JSON.stringify(alertForm)
        });
      }
      
      setAlertModal(false);
      setSelectedId(null);
      setAlertForm({ title: '', message: '', type: 'warning', active: true });
      loadDatabase();
    } catch (err) {
      console.error(err);
    }
  };

  const handleAlertEdit = (alert: any) => {
    setSelectedId(alert.id);
    setAlertForm({
      title: alert.title,
      message: alert.message,
      type: alert.type,
      active: alert.active
    });
    setAlertModal(true);
  };

  const handleAlertDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this alert? This will remove the warning immediately.")) return;
    try {
      await safeFetch(`/api/alerts/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': 'Bearer admin_token_val_2026', 'x-admin-token': 'true' }
      });
      loadDatabase();
    } catch (err) {
      console.error(err);
    }
  };

  const toggleAlertActive = async (id: number, currentActive: boolean) => {
    try {
      await safeFetch(`/api/alerts/${id}`, {
        method: 'PATCH',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': 'Bearer admin_token_val_2026', 
          'x-admin-token': 'true' 
        },
        body: JSON.stringify({ active: !currentActive })
      });
      loadDatabase();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col md:flex-row transition-colors">
      
      {/* Sidebar Navigation */}
      <div className="w-full md:w-80 bg-slate-900 border-r border-slate-800 p-8 flex flex-col justify-between shrink-0">
        <div className="space-y-12">
          <Logo variant="dark" />
          
          <div className="flex flex-col gap-2.5 text-left">
            {[
              { id: 'stats', label: 'Overview Panel', icon: LayoutDashboard },
              { id: 'projects', label: 'Manage Projects', icon: Layers },
              { id: 'blog', label: 'Manage Tech Blogs', icon: Newspaper },
              { id: 'messages', label: 'Inquiries Drawer', icon: MessageSquare },
              { id: 'alerts', label: 'Emergency Alerts', icon: AlertTriangle }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full flex items-center gap-3 px-5 py-4 rounded-2xl text-xs font-black uppercase tracking-wider transition-all duration-300 ${
                    activeTab === tab.id
                      ? "bg-emerald-500 text-slate-950"
                      : "text-slate-400 hover:bg-slate-800/50 hover:text-white"
                  }`}
                >
                  <Icon size={16} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <button 
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 px-5 py-4 bg-slate-950 border border-slate-800 hover:bg-rose-500 hover:text-white rounded-2xl text-xs font-black uppercase tracking-wider transition-all mt-8 shrink-0"
        >
          <LogOut size={16} /> Logout Pane
        </button>
      </div>

      {/* Main Admin Console Area */}
      <div className="flex-1 p-8 md:p-12 overflow-y-auto max-h-screen text-left">
        
        {/* Header Block bar */}
        <div className="flex justify-between items-center mb-12 border-b border-slate-900 pb-6">
          <div>
            <h1 className="text-3xl font-black">Administration Module</h1>
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mt-1">
              Active Session: <span className="text-emerald-400">{user.email}</span>
            </p>
          </div>
          <span className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-[10px] font-extrabold text-emerald-400 uppercase tracking-widest">
            Postgres Database Live
          </span>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center h-96 gap-3">
            <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Querying Container Tables...</p>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            
            {/* Overview Stats Tab */}
            {activeTab === 'stats' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  
                  {/* Stat Card 1 */}
                  <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2rem] flex flex-col justify-between">
                    <span className="text-xs font-extrabold uppercase tracking-widest text-slate-500">Active Engineering Projects</span>
                    <h2 className="text-5xl font-black text-emerald-450 text-emerald-400 mt-6">{projects.length}</h2>
                  </div>

                  {/* Stat Card 2 */}
                  <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2rem] flex flex-col justify-between">
                    <span className="text-xs font-extrabold uppercase tracking-widest text-slate-500">Tech Blog Publications</span>
                    <h2 className="text-5xl font-black text-blue-400 mt-6">{blogs.length}</h2>
                  </div>

                  {/* Stat Card 3 */}
                  <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2rem] flex flex-col justify-between">
                    <span className="text-xs font-extrabold uppercase tracking-widest text-slate-500">Client Opportunities Ingested</span>
                    <h2 className="text-5xl font-black text-amber-400 mt-6">{messages.length}</h2>
                  </div>

                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-[2.5rem] p-10">
                  <h3 className="text-xl font-bold mb-4">PostgreSQL Engine Details</h3>
                  <p className="text-sm font-light text-slate-400 leading-relaxed max-w-2xl">
                    All forms and clients interact directly with a secure container-backed simulation engine. Operations are transactional, validated at backend middleware modules to guarantee data integrity.
                  </p>
                </div>
              </motion.div>
            )}

            {/* Projects Manager Tab */}
            {activeTab === 'projects' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <div className="flex justify-between items-center bg-slate-900 p-6 rounded-[2rem] border border-slate-800">
                  <h2 className="text-xl font-bold">Audit Portfolio List</h2>
                  <button 
                    onClick={() => handleOpenProjectModal()}
                    className="px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black uppercase tracking-wider rounded-xl flex items-center gap-1.5 transition-all"
                  >
                    <Plus size={16} /> Add New Project
                  </button>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-[2.5rem] overflow-hidden">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-950 text-slate-500 uppercase tracking-wider font-extrabold">
                      <tr>
                        <th className="p-6">Thumbnail</th>
                        <th className="p-6">Title Info</th>
                        <th className="p-6">Category</th>
                        <th className="p-6">Tech Used</th>
                        <th className="p-6 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-850 divide-slate-800">
                      {projects.map(proj => (
                        <tr key={proj.id} className="hover:bg-slate-900/50">
                          <td className="p-6">
                            <img src={proj.image} alt="Thumb" className="w-14 h-10 object-cover rounded-lg border border-slate-800" />
                          </td>
                          <td className="p-6 font-extrabold text-white text-sm">{proj.title}</td>
                          <td className="p-6 text-slate-400 font-semibold">{proj.category}</td>
                          <td className="p-6">
                            <div className="flex flex-wrap gap-1 max-w-xs">
                              {proj.technologies.slice(0, 3).map((t: string, i: number) => (
                                <span key={i} className="px-2 py-0.5 bg-slate-950 rounded text-[9px] font-bold border border-slate-850 border-slate-800">{t}</span>
                              ))}
                              {proj.technologies.length > 3 && <span>+ {proj.technologies.length - 3} more</span>}
                            </div>
                          </td>
                          <td className="p-6 text-right space-x-2 whitespace-nowrap">
                            <button onClick={() => handleOpenProjectModal(proj)} className="p-2 bg-slate-950 text-emerald-450 hover:bg-emerald-500 hover:text-slate-950 rounded-xl transition-all"><Edit size={14} /></button>
                            <button onClick={() => handleProjectDelete(proj.id)} className="p-2 bg-slate-950 text-rose-500 hover:bg-rose-500 hover:text-white rounded-xl transition-all"><Trash2 size={14} /></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {projects.length === 0 && <p className="p-12 text-slate-500 text-center">No projects loaded inside the system.</p>}
                </div>
              </motion.div>
            )}

            {/* Tech Blogs Manager Tab */}
            {activeTab === 'blog' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <div className="flex justify-between items-center bg-slate-900 p-6 rounded-[2rem] border border-slate-800">
                  <h2 className="text-xl font-bold font-black">Audit Tech Publications</h2>
                  <button 
                    onClick={() => handleOpenBlogModal()}
                    className="px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black uppercase tracking-wider rounded-xl flex items-center gap-1.5 transition-all"
                  >
                    <Plus size={16} /> Add Article
                  </button>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-[2.5rem] overflow-hidden">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-950 text-slate-400 uppercase tracking-widest font-extrabold">
                      <tr>
                        <th className="p-6">Thumbnail</th>
                        <th className="p-6">Post Title</th>
                        <th className="p-6">Category</th>
                        <th className="p-6">Published on</th>
                        <th className="p-6 text-right font-black">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {blogs.map(post => (
                        <tr key={post.id} className="hover:bg-slate-900/50">
                          <td className="p-6">
                            <img src={post.image} alt="Thumb" className="w-14 h-10 object-cover rounded-lg border border-slate-800" />
                          </td>
                          <td className="p-6 font-extrabold text-white text-sm">{post.title}</td>
                          <td className="p-6 font-bold text-slate-450 text-slate-400">{post.category}</td>
                          <td className="p-6 font-semibold text-slate-500">{new Date(post.createdAt).toLocaleDateString()}</td>
                          <td className="p-6 text-right space-x-2 whitespace-nowrap">
                            <button onClick={() => handleOpenBlogModal(post)} className="p-2 bg-slate-950 text-emerald-400 hover:bg-emerald-500 hover:text-slate-950 rounded-xl transition-all"><Edit size={14} /></button>
                            <button onClick={() => handleBlogDelete(post.id)} className="p-2 bg-slate-950 text-rose-500 hover:bg-rose-500 hover:text-white rounded-xl transition-all"><Trash2 size={14} /></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {blogs.length === 0 && <p className="p-12 text-slate-500 text-center">No posts synchronized currently.</p>}
                </div>
              </motion.div>
            )}

            {/* Inquiries Messages Drawer Tab */}
            {activeTab === 'messages' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <div className="bg-slate-900 p-6 rounded-[2rem] border border-slate-800">
                  <h2 className="text-xl font-bold font-black">Incoming Client Leads</h2>
                  <p className="text-xs text-slate-500 mt-1">Audit prospective collaborations and active inquiries</p>
                </div>

                <div className="space-y-6">
                  {messages.map(msg => (
                    <div key={msg.id} className="p-8 bg-slate-900 border border-slate-850 border-slate-800 rounded-3xl flex flex-col justify-between gap-6 hover:border-emerald-500/20 transition-colors">
                      <div className="flex justify-between items-start flex-wrap gap-4">
                        <div>
                          <div className="flex items-center gap-2.5">
                            <h3 className="text-lg font-black text-white">{msg.name}</h3>
                            <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wide border ${
                              msg.status === 'unread' 
                                ? 'bg-amber-500/10 text-amber-500 border-amber-555 border-amber-500/20' 
                                : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                            }`}>
                              {msg.status}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 mt-1">Email: <span className="font-semibold text-slate-300">{msg.email}</span> | Phone: <span className="font-semibold text-slate-300">{msg.phone || "Not provided"}</span></p>
                        </div>
                        <span className="text-[10px] font-semibold text-slate-500">{new Date(msg.createdAt).toDateString()}</span>
                      </div>

                      <div className="p-4 bg-slate-950/70 border border-slate-800 rounded-2xl">
                        <p className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider mb-1">Subject: {msg.subject}</p>
                        <p className="text-sm text-slate-350 text-slate-300 font-light leading-relaxed">{msg.message}</p>
                      </div>

                      <div className="flex gap-2.5 justify-end">
                        <button onClick={() => handleMessageStatus(msg.id, 'read')} className="px-4 py-2 bg-slate-950 hover:bg-slate-800 text-xs font-bold rounded-xl flex items-center gap-1.5"><CheckCircle size={12} className="text-emerald-500" /> Mark Read</button>
                        <button onClick={() => handleMessageDelete(msg.id)} className="px-4 py-2 bg-slate-950 hover:bg-rose-600 hover:text-white text-xs font-bold text-rose-500 rounded-xl flex items-center gap-1.5"><Trash2 size={12} /> Delete Message</button>
                      </div>
                    </div>
                  ))}
                  {messages.length === 0 && <p className="p-12 text-slate-500 text-center">Inquiries box is empty.</p>}
                </div>
              </motion.div>
            )}

            {/* Emergency Alerts Dynamic Control Panel */}
            {activeTab === 'alerts' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-slate-900 p-6 rounded-[2rem] border border-slate-800 gap-4">
                  <div>
                    <h2 className="text-xl font-bold font-black flex items-center gap-2 text-amber-500">
                      <AlertTriangle size={20} className="animate-pulse shrink-0" />
                      Portfolio Notice Bulletins
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">Publish notices, system alerts or general portfolio bulletins instantly</p>
                  </div>
                  <button 
                    onClick={() => {
                      setSelectedId(null);
                      setAlertForm({ title: '', message: '', type: 'warning', active: true });
                      setAlertModal(true);
                    }}
                    className="flex items-center gap-1.5 px-5 py-3 bg-amber-500 hover:bg-amber-400 active:scale-95 transition-all text-slate-950 text-xs font-black uppercase tracking-wider rounded-xl mr-2 font-bold shrink-0 shadow-md"
                  >
                    <Plus size={14} /> New Warning
                  </button>
                </div>

                <div className="bg-slate-900 rounded-[2rem] border border-slate-800 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse min-w-[600px]">
                      <thead>
                        <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-widest font-black bg-slate-950/40">
                          <th className="p-5">Title & Warning Content</th>
                          <th className="p-5">Severity Level</th>
                          <th className="p-5">Status</th>
                          <th className="p-5">Created On</th>
                          <th className="p-5 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800">
                        {alerts.map(alert => (
                          <tr key={alert.id} className="hover:bg-slate-950/20 transition-colors">
                            <td className="p-5 max-w-sm">
                              <span className="font-extrabold text-sm text-white block mb-0.5">{alert.title}</span>
                              <span className="text-xs text-slate-400 line-clamp-2 block">{alert.message}</span>
                            </td>
                            <td className="p-5">
                              <span className={`px-2.5 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-widest border ${
                                alert.type === 'danger' 
                                  ? 'bg-red-500/10 text-red-500 border-red-500/20' 
                                  : alert.type === 'warning'
                                  ? 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                                  : 'bg-blue-500/10 text-blue-500 border-blue-500/20'
                              }`}>
                                {alert.type}
                              </span>
                            </td>
                            <td className="p-5">
                              <button
                                onClick={() => toggleAlertActive(alert.id, alert.active)}
                                className={`px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all border ${
                                  alert.active
                                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20'
                                    : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700'
                                }`}
                              >
                                {alert.active ? '● Active (On)' : '○ Inactive (Off)'}
                              </button>
                            </td>
                            <td className="p-5 text-slate-400 font-mono text-[11px]">
                              {new Date(alert.createdAt).toLocaleString()}
                            </td>
                            <td className="p-5 text-right">
                              <div className="flex gap-2 justify-end">
                                <button 
                                  onClick={() => handleAlertEdit(alert)} 
                                  className="p-2.5 bg-slate-950 hover:bg-slate-800 text-slate-300 rounded-xl transition-colors"
                                  title="Edit Alert Properties"
                                >
                                  <Edit size={14} />
                                </button>
                                <button 
                                  onClick={() => handleAlertDelete(alert.id)} 
                                  className="p-2.5 bg-slate-950 hover:bg-rose-600 hover:text-white text-rose-500 rounded-xl transition-colors"
                                  title="Delete Alert"
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {alerts.length === 0 && <p className="p-12 text-slate-500 text-center">No alerts registered. Tap 'New Warning' above to trigger your first notice.</p>}
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        )}

      </div>

      {/* Interactive Projects Modal Form */}
      {projectModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md overflow-y-auto">
          <motion.div className="w-full max-w-2xl bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-[2.5rem] p-8 md:p-10 shadow-2xl relative border border-slate-200 dark:border-slate-800 max-h-[90vh] overflow-y-auto">
            <h3 className="text-2xl font-black mb-6">{selectedId ? "Edit Project Blueprint" : "Register Project Blueprint"}</h3>
            <form onSubmit={handleProjectSubmit} className="space-y-5 text-left">
              <div>
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Project Title</label>
                <input 
                  type="text" 
                  value={projectForm.title} 
                  onChange={e => setProjectForm({ ...projectForm, title: e.target.value })} 
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-5 py-3 rounded-xl mt-1.5 text-xs font-medium focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                  placeholder="My System Design" 
                  required 
                />
              </div>

              <div>
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Engineering Category</label>
                <select 
                  value={projectForm.category} 
                  onChange={e => setProjectForm({ ...projectForm, category: e.target.value })} 
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-5 py-3 rounded-xl mt-1.5 text-xs font-bold text-slate-750 text-slate-650"
                >
                  <option value="Full-Stack Development">Full-Stack Development</option>
                  <option value="Website Development">Website Development</option>
                  <option value="IoT Development">IoT Development</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Brief Specifications Description</label>
                <textarea 
                  value={projectForm.description} 
                  onChange={e => setProjectForm({ ...projectForm, description: e.target.value })} 
                  rows={3} 
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-5 py-3 rounded-xl mt-1.5 text-xs font-medium resize-none focus:outline-none"
                  placeholder="Explain scope of accomplishments..." 
                  required 
                />
              </div>

              <div>
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Thumbnail Image URL</label>
                <input 
                  type="text" 
                  value={projectForm.image} 
                  onChange={e => setProjectForm({ ...projectForm, image: e.target.value })} 
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-5 py-3 rounded-xl mt-1.5 text-xs font-medium"
                  placeholder="https://images.unsplash.com/..." 
                />
              </div>

              <div>
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Technologies Used (Comma Separated)</label>
                <input 
                  type="text" 
                  value={projectForm.technologies} 
                  onChange={e => setProjectForm({ ...projectForm, technologies: e.target.value })} 
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-5 py-3 rounded-xl mt-1.5 text-xs font-medium"
                  placeholder="React, Next.js, Node.js, ESP32" 
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Github URL</label>
                  <input 
                    type="text" 
                    value={projectForm.githubUrl} 
                    onChange={e => setProjectForm({ ...projectForm, githubUrl: e.target.value })} 
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-5 py-3 rounded-xl mt-1.5 text-xs font-medium"
                    placeholder="https://github.com/..." 
                  />
                </div>
                <div>
                  <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Live Demo URL</label>
                  <input 
                    type="text" 
                    value={projectForm.demoUrl} 
                    onChange={e => setProjectForm({ ...projectForm, demoUrl: e.target.value })} 
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-5 py-3 rounded-xl mt-1.5 text-xs font-medium"
                    placeholder="https://demo.example.com" 
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-4 justify-end">
                <button type="button" onClick={() => setProjectModal(false)} className="px-5 py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-xs font-bold rounded-xl text-slate-800 dark:text-white">Cancel</button>
                <button type="submit" className="px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black uppercase tracking-wider rounded-xl flex items-center gap-1.5"><Save size={14} /> Save Blueprint</button>
              </div>

            </form>
          </motion.div>
        </div>
      )}

      {/* Interactive Tech Blog Modal Form */}
      {blogModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md overflow-y-auto">
          <motion.div className="w-full max-w-2xl bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-[2.5rem] p-8 md:p-10 shadow-2xl relative border border-slate-200 dark:border-slate-800 max-h-[90vh] overflow-y-auto">
            <h3 className="text-2xl font-black mb-6">{selectedId ? "Edit Publication Details" : "Compose Publication Draft"}</h3>
            <form onSubmit={handleBlogSubmit} className="space-y-5 text-left">
              <div>
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Article Title</label>
                <input 
                  type="text" 
                  value={blogForm.title} 
                  onChange={e => setBlogForm({ ...blogForm, title: e.target.value })} 
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-5 py-3 rounded-xl mt-1.5 text-xs font-semibold focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                  placeholder="Mastering Water flows..." 
                  required 
                />
              </div>

              <div>
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Primary Category</label>
                <select 
                  value={blogForm.category} 
                  onChange={e => setBlogForm({ ...blogForm, category: e.target.value })} 
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-5 py-3 rounded-xl mt-1.5 text-xs font-bold text-slate-650"
                >
                  <option value="Full-Stack Development">Full-Stack Development</option>
                  <option value="Website Development">Website Development</option>
                  <option value="IoT Development">IoT Development</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Article Content Draft (Supports Line breaks)</label>
                <textarea 
                  value={blogForm.content} 
                  onChange={e => setBlogForm({ ...blogForm, content: e.target.value })} 
                  rows={6} 
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-5 py-3 rounded-xl mt-1.5 text-xs font-medium resize-none focus:outline-none"
                  placeholder="Compose article paragraphs..." 
                  required 
                />
              </div>

              <div>
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Banner Illustration Image URL</label>
                <input 
                  type="text" 
                  value={blogForm.image} 
                  onChange={e => setBlogForm({ ...blogForm, image: e.target.value })} 
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-5 py-3 rounded-xl mt-1.5 text-xs font-medium"
                  placeholder="https://images.unsplash.com/..." 
                />
              </div>

              <div className="flex gap-3 pt-4 justify-end font-bold">
                <button type="button" onClick={() => setBlogModal(false)} className="px-5 py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-xs font-bold rounded-xl text-slate-800 dark:text-white">Cancel</button>
                <button type="submit" className="px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black uppercase tracking-wider rounded-xl flex items-center gap-1.5"><Save size={14} /> Post Publication</button>
              </div>

            </form>
          </motion.div>
        </div>
      )}

      {/* Interactive Emergency Alert Modal Form */}
      {alertModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md overflow-y-auto text-slate-900">
          <motion.div className="w-full max-w-2xl bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-[2.5rem] p-8 md:p-10 shadow-2xl relative border border-slate-200 dark:border-slate-800 max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setAlertModal(false)}
              className="absolute top-6 right-6 p-2 bg-slate-100 hover:bg-rose-500 hover:text-white text-slate-400 dark:bg-slate-950 rounded-full transition-colors"
            >
              <X size={16} />
            </button>

            <h3 className="text-2xl font-black mb-6 dark:text-white">{selectedId ? "Edit Emergency Warning" : "Compose Emergency Warning"}</h3>
            <form onSubmit={handleAlertSubmit} className="space-y-5 text-left">
              <div>
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Notice Title / Subject Prefix</label>
                <input 
                  type="text" 
                  value={alertForm.title} 
                  onChange={e => setAlertForm({ ...alertForm, title: e.target.value })} 
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-5 py-3 rounded-xl mt-1.5 text-xs font-medium focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 dark:text-white"
                  placeholder="e.g. Heavy Rainfall Warning, Scheduled Power Maintenance" 
                  required 
                />
              </div>

              <div>
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Severity Classification</label>
                <select 
                  value={alertForm.type} 
                  onChange={e => setAlertForm({ ...alertForm, type: e.target.value as any })} 
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-5 py-3 rounded-xl mt-1.5 text-xs font-bold text-slate-900 dark:text-white bg-white"
                >
                  <option value="warning">Warning (Amber - General Caution / Weather alerts)</option>
                  <option value="danger">Danger (Red - Immediate Emergency / Safety threats)</option>
                  <option value="info">Info (Blue - General City Announcements / Service notices)</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Warning Message Description</label>
                <textarea 
                  value={alertForm.message} 
                  onChange={e => setAlertForm({ ...alertForm, message: e.target.value })} 
                  rows={4} 
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-5 py-3 rounded-xl mt-1.5 text-xs font-medium resize-none focus:outline-none dark:text-white"
                  placeholder="Detailed instructions or bulletins for profile visitors..." 
                  required 
                />
              </div>

              <div className="flex items-center gap-2.5 py-2">
                <input 
                  type="checkbox" 
                  id="alertActiveInput"
                  checked={alertForm.active} 
                  onChange={e => setAlertForm({ ...alertForm, active: e.target.checked })} 
                  className="w-4 h-4 text-emerald-500 border-slate-300 rounded focus:ring-emerald-500"
                />
                <label htmlFor="alertActiveInput" className="text-xs font-bold text-slate-400 select-none">
                  Publish alert to the public web portal immediately
                </label>
              </div>

              <div className="flex gap-3 pt-4 justify-end font-bold">
                <button type="button" onClick={() => setAlertModal(false)} className="px-5 py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-xs font-bold rounded-xl text-slate-800 dark:text-white">Cancel</button>
                <button type="submit" className="px-5 py-3 bg-amber-500 hover:bg-amber-450 hover:bg-amber-400 text-slate-950 text-xs font-black uppercase tracking-wider rounded-xl flex items-center gap-1.5"><Save size={14} /> Commit Notice</button>
              </div>

            </form>
          </motion.div>
        </div>
      )}

    </div>
  );
};
