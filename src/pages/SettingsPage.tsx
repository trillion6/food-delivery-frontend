import * as React from 'react';
import { 
  Palette, Globe, Shield, UserCircle, CreditCard, 
  MapPin, Download, Trash2, LogOut, Info,
  Smartphone, FileText, Activity, Type, Bell
} from 'lucide-react';

import { SettingsHeader } from '@/components/Settings/SettingsHeader';
import { SettingsSection } from '@/components/Settings/SettingsSection';
import { SettingsItem } from '@/components/Settings/SettingsItem';
import { SettingsToggle } from '@/components/Settings/SettingsToggle';
import { ThemeSelector } from '@/components/Settings/ThemeSelector';
import { ColorPicker } from '@/components/Settings/ColorPicker';
import { SettingsSkeleton } from '@/components/Settings/SettingsSkeleton';

export function SettingsPage() {
  const [isLoading, setIsLoading] = React.useState(true);
  
  // Local UI State for interactive toggles
  const [theme, setTheme] = React.useState<'light' | 'dark' | 'system'>('system');
  const [accentColor, setAccentColor] = React.useState('bg-orange-500');
  
  const [reduceMotion, setReduceMotion] = React.useState(false);
  const [highContrast, setHighContrast] = React.useState(false);
  const [largeText, setLargeText] = React.useState(false);
  
  const [pushNotifications, setPushNotifications] = React.useState(true);
  const [emailNotifications, setEmailNotifications] = React.useState(false);

  React.useEffect(() => {
    // Simulate loading state
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <SettingsSkeleton />;
  }

  return (
    <div className="min-h-screen bg-background pb-32">
      <SettingsHeader />
      
      <div className="pt-4">
        {/* Account */}
        <SettingsSection title="Account">
          <SettingsItem 
            icon={<UserCircle className="size-5" />} 
            title="Profile Information" 
            subtitle="Name, Email, Phone number"
          />
          <SettingsItem 
            icon={<CreditCard className="size-5" />} 
            title="Payment Methods" 
            subtitle="Manage your saved cards"
          />
          <SettingsItem 
            icon={<MapPin className="size-5" />} 
            title="Saved Addresses" 
            subtitle="Home, Work, and others"
          />
        </SettingsSection>

        {/* Appearance */}
        <SettingsSection title="Appearance">
          <div className="p-2">
            <h3 className="px-3 pb-2 text-sm font-medium text-muted-foreground">Theme</h3>
            <ThemeSelector currentTheme={theme} onSelect={setTheme} />
          </div>
          <div className="p-2 border-t border-border/50">
            <h3 className="px-3 pt-2 text-sm font-medium text-muted-foreground">Accent Color</h3>
            <ColorPicker selectedColor={accentColor} onSelect={setAccentColor} />
          </div>
          <SettingsItem 
            icon={<Type className="size-5" />} 
            title="Typography Scale" 
            value="Default"
          />
        </SettingsSection>

        {/* Accessibility */}
        <SettingsSection title="Accessibility">
          <SettingsToggle 
            icon={<Activity className="size-5" />}
            title="Reduce Motion"
            subtitle="Minimize UI animations"
            isOn={reduceMotion}
            onToggle={setReduceMotion}
          />
          <SettingsToggle 
            icon={<Palette className="size-5" />}
            title="High Contrast"
            subtitle="Increase text legibility"
            isOn={highContrast}
            onToggle={setHighContrast}
          />
          <SettingsToggle 
            icon={<Type className="size-5" />}
            title="Large Text"
            subtitle="Increase default font size"
            isOn={largeText}
            onToggle={setLargeText}
          />
        </SettingsSection>

        {/* Personalization */}
        <SettingsSection title="Personalization">
          <SettingsItem 
            icon={<Globe className="size-5" />} 
            title="Language" 
            value="English (US)"
          />
          <SettingsItem 
            icon={<CreditCard className="size-5" />} 
            title="Currency" 
            value="USD ($)"
          />
          <SettingsItem 
            icon={<MapPin className="size-5" />} 
            title="Region" 
            value="United States"
          />
        </SettingsSection>

        {/* Notifications */}
        <SettingsSection title="Notifications">
          <SettingsToggle 
            icon={<Bell className="size-5" />}
            title="Push Notifications"
            subtitle="Order updates and offers"
            isOn={pushNotifications}
            onToggle={setPushNotifications}
          />
          <SettingsToggle 
            icon={<FileText className="size-5" />}
            title="Email Notifications"
            subtitle="Weekly summaries and receipts"
            isOn={emailNotifications}
            onToggle={setEmailNotifications}
          />
        </SettingsSection>

        {/* Privacy & Security */}
        <SettingsSection title="Privacy & Security">
          <SettingsItem 
            icon={<Shield className="size-5" />} 
            title="Security Settings" 
            subtitle="2FA and connected devices"
          />
          <SettingsItem 
            icon={<Download className="size-5" />} 
            title="Download Your Data" 
            subtitle="Get a copy of your information"
          />
          <SettingsItem 
            icon={<Trash2 className="size-5" />} 
            title="Delete Account" 
            subtitle="Permanently remove your account"
            destructive
          />
        </SettingsSection>

        {/* About */}
        <SettingsSection title="About">
          <SettingsItem 
            icon={<Info className="size-5" />} 
            title="Version" 
            value="v2.4.0 (Build 849)"
          />
          <SettingsItem 
            icon={<FileText className="size-5" />} 
            title="Terms of Service" 
          />
          <SettingsItem 
            icon={<Shield className="size-5" />} 
            title="Privacy Policy" 
          />
          <SettingsItem 
            icon={<Smartphone className="size-5" />} 
            title="Open Source Licenses" 
          />
        </SettingsSection>

        {/* Actions */}
        <div className="px-4 mt-8 mb-12">
          <button className="w-full flex items-center justify-center gap-2 p-4 rounded-2xl bg-secondary/50 text-red-500 font-bold hover:bg-red-500/10 transition-colors">
            <LogOut className="size-5" />
            Log Out
          </button>
        </div>

      </div>
    </div>
  );
}
