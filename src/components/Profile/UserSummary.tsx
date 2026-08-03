import { motion } from 'framer-motion';
import { Mail, Phone, Calendar } from 'lucide-react';
import { MOCK_USER } from '@/data/profileMockData';

export function UserSummary() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col gap-4 px-4 py-6"
    >
      <div className="flex flex-col gap-3 rounded-2xl bg-card border border-border/50 p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary/50 text-foreground">
            <Mail className="size-5" />
          </div>
          <div className="flex flex-col overflow-hidden">
            <span className="text-xs text-muted-foreground">Email</span>
            <span className="truncate font-medium">{MOCK_USER.email}</span>
          </div>
        </div>

        <div className="h-[1px] w-full bg-border/50" />

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary/50 text-foreground">
            <Phone className="size-5" />
          </div>
          <div className="flex flex-col overflow-hidden">
            <span className="text-xs text-muted-foreground">Phone</span>
            <span className="truncate font-medium">{MOCK_USER.phone}</span>
          </div>
        </div>

        <div className="h-[1px] w-full bg-border/50" />

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary/50 text-foreground">
            <Calendar className="size-5" />
          </div>
          <div className="flex flex-col overflow-hidden">
            <span className="text-xs text-muted-foreground">Member Since</span>
            <span className="truncate font-medium">{MOCK_USER.memberSince}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
