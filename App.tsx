
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ChatTutor from './components/ChatTutor';
import LessonMaker from './components/LessonMaker';
import QuizArena from './components/QuizArena';
import UpgradeModal from './components/UpgradeModal';
import SettingsModal from './components/SettingsModal';
import { AppView, UserProfile } from './types';
import { Sparkles, ArrowRight, MessageCircle, BookOpen, GraduationCap, TrendingUp, Calendar, Zap, Crown, Target, BarChart, ChevronRight, Lock } from 'lucide-react';

const XP_PER_LEVEL = 1000;

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.HOME);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: 'Student',
    xp: 0,
    level: 1,
    streak: 1,
    isPremium: false 
  });
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);

  // Load profile from local storage and handle onboarding
  useEffect(() => {
    const savedProfile = localStorage.getItem('panika_user_profile');
    if (savedProfile) {
      try {
        const parsed = JSON.parse(savedProfile);
        setUserProfile({ ...parsed, isPremium: parsed.isPremium ?? false });
        // If name is still default 'Student' but they have a saved profile, maybe prompt settings? 
        // Logic below handles "First time" separately if needed, but here we assume if they have data they are good.
      } catch (e) {
        console.error("Failed to load profile", e);
      }
    } else {
      // First time user (or cleared cache)
      // Open settings to force name set? Or just let them be 'Student'.
      // Let's auto-open settings for onboarding feel
      setTimeout(() => setIsSettingsModalOpen(true), 1000);
    }
  }, []);

  const saveProfile = (profile: UserProfile) => {
    setUserProfile(profile);
    localStorage.setItem('panika_user_profile', JSON.stringify(profile));
  };

  const addXp = (amount: number) => {
    const prev = userProfile;
    const newXp = prev.xp + amount;
    const newLevel = Math.floor(newXp / XP_PER_LEVEL) + 1;
    
    if (newLevel > prev.level) {
      setShowLevelUp(true);
      setTimeout(() => setShowLevelUp(false), 3000);
    }

    const newProfile = { ...prev, xp: newXp, level: newLevel };
    saveProfile(newProfile);
  };

  const handleUpgrade = () => {
    const newProfile = { ...userProfile, isPremium: true };
    saveProfile(newProfile);
    setIsUpgradeModalOpen(false);
    alert("Welcome to Premium! All features are now unlocked.");
  };

  const handleUpdateProfile = (name: string) => {
    const newProfile = { ...userProfile, name };
    saveProfile(newProfile);
  };

  const handleResetProgress = () => {
    if (window.confirm("Are you sure? This will delete all your progress, lessons, and stats. This cannot be undone.")) {
      localStorage.removeItem('panika_user_profile');
      localStorage.removeItem('panika_saved_lessons');
      setUserProfile({
        name: 'Student',
        xp: 0,
        level: 1,
        streak: 1,
        isPremium: false
      });
      setIsSettingsModalOpen(false);
      window.location.reload();
    }
  };

  const renderLockedFeature = (featureName: string, icon: React.ReactNode) => (
    <div className="flex flex-col items-center justify-center min-h-[400px] bg-white rounded-3xl p-10 text-center shadow-xl border border-slate-100 relative overflow-hidden">
       {/* Background pattern */}
       <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagonal-stripes.png')] opacity-5"></div>
       <div className="absolute -top-20 -right-20 w-64 h-64 bg-slate-100 rounded-full blur-3xl opacity-50"></div>

       <div className="w-20 h-20 bg-slate-100 rounded-2xl flex items-center justify-center mb-6 relative">
          <div className="absolute -top-2 -right-2 bg-amber-500 rounded-full p-1.5 border-2 border-white shadow-sm">
             <Lock className="w-4 h-4 text-white" />
          </div>
          {icon}
       </div>
       
       <h2 className="text-3xl font-bold text-slate-900 mb-3">{featureName} is Locked</h2>
       <p className="text-slate-500 max-w-md mb-8 leading-relaxed">
         Upgrade to <span className="font-bold text-indigo-600">Panika Premium</span> to access unlimited AI-generated lessons, quizzes, and advanced analytics.
       </p>

       <button
         onClick={() => setIsUpgradeModalOpen(true)}
         className="px-8 py-4 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-white rounded-xl font-bold shadow-lg shadow-amber-200 hover:shadow-amber-300 transition-all transform hover:-translate-y-1 flex items-center gap-2"
       >
         <Crown className="w-5 h-5" />
         Unlock Premium
       </button>
    </div>
  );

  const renderContent = () => {
    switch (currentView) {
      case AppView.CHAT:
        return <ChatTutor onAddXp={addXp} />;
      
      case AppView.LESSON:
        if (!userProfile.isPremium) {
           return renderLockedFeature('Lesson Generator', <BookOpen className="w-8 h-8 text-slate-400" />);
        }
        return <LessonMaker onAddXp={addXp} />;
      
      case AppView.QUIZ:
        if (!userProfile.isPremium) {
           return renderLockedFeature('Quiz Arena', <GraduationCap className="w-8 h-8 text-slate-400" />);
        }
        return <QuizArena onAddXp={addXp} />;
      
      case AppView.HOME:
      default:
        return (
          <div className="animate-fade-in space-y-8 pb-12">
            
            {/* Professional Hero Section */}
            <div className={`relative overflow-hidden rounded-3xl shadow-2xl transition-all duration-500 ${userProfile.isPremium ? 'bg-slate-900' : 'bg-indigo-900'}`}>
               {/* Abstract Background */}
               <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-indigo-600/30 rounded-full blur-3xl"></div>
               <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl"></div>
               <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
               
               <div className="relative z-10 p-8 md:p-12 flex flex-col md:flex-row justify-between items-center gap-8">
                 <div className="max-w-xl space-y-6">
                   {userProfile.isPremium ? (
                     <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/10 rounded-full px-3 py-1 text-xs font-medium text-amber-200">
                        <Crown className="w-3.5 h-3.5 fill-amber-200" />
                        <span className="tracking-widest uppercase">Premium Membership Active</span>
                     </div>
                   ) : (
                     <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/10 rounded-full px-3 py-1 text-xs font-medium text-slate-200">
                        <span className="tracking-widest uppercase">Free Plan</span>
                     </div>
                   )}
                   
                   <div>
                     <h1 className="text-4xl md:text-5xl font-serif font-bold text-white leading-tight mb-2">
                       Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-purple-300">{userProfile.name}</span>
                     </h1>
                     <p className="text-slate-300 text-lg font-light">
                       Your personalized learning path is ready. You are <span className="text-white font-medium">{userProfile.streak} days</span> into your streak.
                     </p>
                   </div>

                   <div className="flex flex-wrap gap-4 pt-2">
                     <button 
                      onClick={() => setCurrentView(AppView.CHAT)}
                      className="px-8 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold shadow-lg shadow-indigo-900/50 hover:shadow-indigo-900/70 transition-all flex items-center group"
                     >
                       <MessageCircle className="w-5 h-5 mr-2" />
                       Resume Chat
                       <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                     </button>
                     
                     {!userProfile.isPremium && (
                        <button 
                         onClick={() => setIsUpgradeModalOpen(true)}
                         className="px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-white rounded-xl font-semibold shadow-lg shadow-amber-900/20 transition-all flex items-center animate-pulse"
                        >
                          <Crown className="w-5 h-5 mr-2 fill-white" />
                          Get Premium
                        </button>
                     )}
                   </div>
                 </div>

                 {/* Analytics Card */}
                 <div className="w-full md:w-80 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-xl relative overflow-hidden group hover:bg-white/10 transition-colors">
                    <div className="flex justify-between items-start mb-6">
                       <div>
                          <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Weekly Progress</p>
                          <h3 className="text-3xl font-bold text-white mt-1">{userProfile.xp} <span className="text-sm font-normal text-indigo-300">XP</span></h3>
                       </div>
                       <div className="p-2 bg-indigo-500/20 rounded-lg">
                          <Zap className="w-6 h-6 text-indigo-300 fill-indigo-300" />
                       </div>
                    </div>
                    
                    {/* Mock Chart */}
                    <div className="flex items-end justify-between h-24 gap-2">
                       {[40, 70, 45, 90, 60, 80, 50].map((h, i) => (
                          <div key={i} className="w-full bg-white/10 rounded-t-sm hover:bg-indigo-500/50 transition-colors relative group/bar" style={{ height: `${h}%` }}>
                             <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover/bar:opacity-100 transition-opacity whitespace-nowrap">
                               {h * 10} XP
                             </div>
                          </div>
                       ))}
                    </div>
                    <div className="flex justify-between mt-2 text-[10px] text-slate-500 font-mono">
                       <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
                    </div>
                 </div>
               </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               {[
                 { label: 'Current Streak', value: `${userProfile.streak} Days`, icon: TrendingUp, color: 'text-emerald-500', bg: 'bg-emerald-50' },
                 { label: 'Current Level', value: `Level ${userProfile.level}`, icon: Crown, color: 'text-amber-500', bg: 'bg-amber-50' },
                 { label: 'Lessons Done', value: '12', icon: BookOpen, color: 'text-purple-500', bg: 'bg-purple-50' },
                 { label: 'Quiz Accuracy', value: '87%', icon: Target, color: 'text-blue-500', bg: 'bg-blue-50' },
               ].map((stat, i) => (
                 <div key={i} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex items-center justify-between group">
                    <div>
                       <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">{stat.label}</p>
                       <p className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{stat.value}</p>
                    </div>
                    <div className={`p-3 rounded-xl ${stat.bg}`}>
                       <stat.icon className={`w-5 h-5 ${stat.color}`} />
                    </div>
                 </div>
               ))}
            </div>

            {/* Modules Grid */}
            <div>
               <div className="flex items-center justify-between mb-6">
                 <h2 className="text-xl font-bold text-slate-900 flex items-center">
                   <Sparkles className="w-5 h-5 text-indigo-600 mr-2" /> 
                   Learning Modules
                 </h2>
               </div>
               
               <div className="grid md:grid-cols-3 gap-6">
                {/* Chat Module (Free) */}
                <div 
                  onClick={() => setCurrentView(AppView.CHAT)}
                  className="group bg-white rounded-3xl p-1 border border-slate-100 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all duration-300 cursor-pointer"
                >
                  <div className="bg-gradient-to-br from-indigo-50 to-white rounded-[20px] p-7 h-full flex flex-col relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-100/50 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700"></div>
                    
                    <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mb-6 relative z-10 group-hover:scale-110 transition-transform duration-300">
                      <MessageCircle className="w-7 h-7 text-indigo-600" />
                    </div>
                    
                    <div className="flex justify-between items-start mb-2">
                       <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">AI Chat Tutor</h3>
                       <span className="px-2 py-0.5 bg-green-100 text-green-700 text-[10px] font-bold rounded uppercase tracking-wide">Free</span>
                    </div>
                    
                    <p className="text-slate-500 text-sm leading-relaxed mb-8 flex-grow">
                       Master conversations with PanikaBot. Features instant corrections, pronunciation, and roleplay.
                    </p>
                    
                    <div className="flex items-center text-sm font-bold text-indigo-600">
                       Start Session <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>

                {/* Lesson Module (Premium) */}
                <div 
                  onClick={() => setCurrentView(AppView.LESSON)}
                  className="group bg-white rounded-3xl p-1 border border-slate-100 shadow-sm hover:shadow-xl hover:border-purple-100 transition-all duration-300 cursor-pointer relative"
                >
                  <div className={`bg-gradient-to-br from-purple-50 to-white rounded-[20px] p-7 h-full flex flex-col relative overflow-hidden ${!userProfile.isPremium ? 'opacity-70 grayscale-[0.5]' : ''}`}>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-100/50 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700"></div>
                    
                    <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mb-6 relative z-10 group-hover:scale-110 transition-transform duration-300">
                      {userProfile.isPremium ? <BookOpen className="w-7 h-7 text-purple-600" /> : <Lock className="w-6 h-6 text-slate-400" />}
                    </div>
                    
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-slate-900 group-hover:text-purple-600 transition-colors">Lesson Generator</h3>
                      {!userProfile.isPremium && (
                        <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-[10px] font-bold rounded uppercase tracking-wide flex items-center gap-1">
                          <Crown className="w-3 h-3" /> Premium
                        </span>
                      )}
                    </div>

                    <p className="text-slate-500 text-sm leading-relaxed mb-8 flex-grow">
                       Generate premium structured lessons on any topic. Includes summaries and audio vocabulary.
                    </p>
                    
                    <div className="flex items-center text-sm font-bold text-purple-600">
                       {userProfile.isPremium ? 'Create Lesson' : 'Unlock Now'} <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>

                {/* Quiz Module (Premium) */}
                <div 
                  onClick={() => setCurrentView(AppView.QUIZ)}
                  className="group bg-white rounded-3xl p-1 border border-slate-100 shadow-sm hover:shadow-xl hover:border-amber-100 transition-all duration-300 cursor-pointer relative"
                >
                  <div className={`bg-gradient-to-br from-amber-50 to-white rounded-[20px] p-7 h-full flex flex-col relative overflow-hidden ${!userProfile.isPremium ? 'opacity-70 grayscale-[0.5]' : ''}`}>
                     <div className="absolute top-0 right-0 w-32 h-32 bg-amber-100/50 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700"></div>
                    
                    <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mb-6 relative z-10 group-hover:scale-110 transition-transform duration-300">
                       {userProfile.isPremium ? <GraduationCap className="w-7 h-7 text-amber-600" /> : <Lock className="w-6 h-6 text-slate-400" />}
                    </div>
                    
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600 transition-colors">Quiz Arena</h3>
                      {!userProfile.isPremium && (
                        <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-[10px] font-bold rounded uppercase tracking-wide flex items-center gap-1">
                          <Crown className="w-3 h-3" /> Premium
                        </span>
                      )}
                    </div>
                    
                    <p className="text-slate-500 text-sm leading-relaxed mb-8 flex-grow">
                       Challenge yourself with adaptive quizzes. Earn big XP rewards and track your accuracy.
                    </p>
                    
                    <div className="flex items-center text-sm font-bold text-amber-600">
                       {userProfile.isPremium ? 'Start Quiz' : 'Unlock Now'} <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Pro Tip Section */}
            <div className="bg-gradient-to-r from-slate-900 to-indigo-900 rounded-2xl p-6 flex items-center justify-between shadow-lg">
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-yellow-400" />
                   </div>
                   <div>
                      <h4 className="text-white font-bold text-lg">Pro Tip</h4>
                      <p className="text-indigo-200 text-sm">Use the microphone in Chat Tutor to improve your pronunciation score.</p>
                   </div>
                </div>
                <button className="hidden md:block px-4 py-2 bg-white text-indigo-900 text-sm font-bold rounded-lg hover:bg-indigo-50 transition-colors">
                   View Tips
                </button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans relative selection:bg-indigo-100 selection:text-indigo-900">
      
      <UpgradeModal 
        isOpen={isUpgradeModalOpen} 
        onClose={() => setIsUpgradeModalOpen(false)} 
        onUpgrade={handleUpgrade}
      />

      <SettingsModal 
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        userProfile={userProfile}
        onUpdateProfile={handleUpdateProfile}
        onResetProgress={handleResetProgress}
      />

      {/* Level Up Overlay */}
      {showLevelUp && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/80 backdrop-blur-sm animate-fade-in">
           <div className="bg-white p-10 rounded-[2rem] shadow-2xl text-center transform scale-110 animate-bounce border-4 border-yellow-400/20 relative overflow-hidden max-w-sm w-full mx-4">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/confetti.png')] opacity-10"></div>
              <Crown className="w-24 h-24 mx-auto text-yellow-500 fill-yellow-400 mb-6 drop-shadow-md" />
              <h2 className="text-4xl font-black text-slate-900 mb-2 tracking-tight">LEVEL UP!</h2>
              <div className="w-16 h-1 bg-yellow-400 mx-auto rounded-full mb-4"></div>
              <p className="text-xl font-medium text-slate-600">You reached <span className="text-indigo-600 font-bold">Level {userProfile.level}</span></p>
              <button 
                onClick={() => setShowLevelUp(false)}
                className="mt-8 w-full py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors"
              >
                Awesome!
              </button>
           </div>
        </div>
      )}

      <Header 
        currentView={currentView} 
        setView={setCurrentView} 
        userProfile={userProfile} 
        onOpenUpgrade={() => setIsUpgradeModalOpen(true)}
        onOpenSettings={() => setIsSettingsModalOpen(true)}
      />
      
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>
      
      <Footer />
    </div>
  );
};

export default App;
