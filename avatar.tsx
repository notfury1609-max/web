interface NavigationProps {
  activeTab: 'home' | 'projects' | 'contact';
  onTabChange: (tab: 'home' | 'projects' | 'contact') => void;
  onHelpClick: () => void;
}

const Navigation = ({ activeTab, onTabChange, onHelpClick }: NavigationProps) => {
  const tabs: { id: 'home' | 'projects' | 'contact'; label: string; emoji: string }[] = [
    { id: 'home', label: 'home', emoji: '🏠' },
    { id: 'projects', label: 'projects', emoji: '📂' },
    { id: 'contact', label: 'contact', emoji: '✉️' },
  ];

  return (
    <div className="flex justify-between p-2 border-b" style={{ borderColor: 'hsl(240 4% 20% / 0.3)' }}>
      <div className="flex gap-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`nav-tab flex items-center gap-1.5 ${
              activeTab === tab.id 
                ? 'bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.5)] border-white' 
                : 'nav-tab-inactive'
            }`}
          >
            <span>{tab.emoji}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>
      <button
        onClick={onHelpClick}
        className="px-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
      >
        [?]
      </button>
    </div>
  );
};

export default Navigation;
