import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navigation from './Navigation';
import DiscordStatus from './DiscordStatus';
import MusicPlayer from './MusicPlayer';
import ProjectsTab from './ProjectsTab';
import ContactTab from './ContactTab';
import TerminalDialog from './TerminalDialog';
import albumCover from '@/assets/album-cover.jpg';

const tracks = [
  {
    title: 'Shake it to the max',
    artist: 'MOLIY',
    albumArt: albumCover,
    duration: '3:00',
    audioSrc: '/audio/shake-it-to-the-max.mp3',
  },
];

// Discord User ID for Lanyard API
const DISCORD_USER_ID = '1401807828963823636';

const ProfileCard = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'projects' | 'contact'>('home');
  const [terminalOpen, setTerminalOpen] = useState(false);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-full max-w-[95vw] sm:max-w-xl md:max-w-2xl lg:max-w-3xl glass-card rounded-2xl overflow-visible relative z-10 border border-white/10 shadow-2xl"
      >
        <Navigation
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onHelpClick={() => setTerminalOpen(true)}
        />

        <div className="p-4 sm:p-5 md:p-6 pb-20">
          <AnimatePresence mode="wait">
            {activeTab === 'home' && (
              <motion.div
                key="home"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
              >
                {/* Header */}
                <div className="mb-4 sm:mb-5 md:mb-6">
                  <h1 className="text-xl sm:text-2xl md:text-3xl mb-0 font-medium leading-none tracking-tight font-retro">
                    Dibyanshu
                  </h1>
                </div>

                {/* Discord Status */}
                <DiscordStatus userId={DISCORD_USER_ID} />

                {/* Music Player */}
                <MusicPlayer tracks={tracks} />
              </motion.div>
            )}

            {activeTab === 'projects' && (
              <motion.div
                key="projects"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
              >
                <ProjectsTab />
              </motion.div>
            )}

            {activeTab === 'contact' && (
              <motion.div
                key="contact"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
              >
                <ContactTab />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        <div className="absolute bottom-4 left-0 right-0 flex justify-center px-4">
           <div className="flex gap-2 p-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10 shadow-xl">
             {[
               { id: 'home', emoji: '🏠' },
               { id: 'projects', emoji: '📂' },
               { id: 'contact', emoji: '✉️' }
             ].map((tab) => (
               <button
                 key={tab.id}
                 onClick={() => setActiveTab(tab.id as any)}
                 className={`w-10 h-10 flex items-center justify-center rounded-full transition-all duration-300 ${
                   activeTab === tab.id 
                     ? 'bg-white text-black scale-110 shadow-[0_0_15px_rgba(255,255,255,0.6)]' 
                     : 'text-white/60 hover:text-white hover:bg-white/10'
                 }`}
               >
                 <span className="text-lg">{tab.emoji}</span>
               </button>
             ))}
           </div>
        </div>
      </motion.div>

      <TerminalDialog open={terminalOpen} onOpenChange={setTerminalOpen} />
    </>
  );
};

export default ProfileCard;
