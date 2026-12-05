import { useState } from "react";
import { ChevronRight, User, Bell, Sun, Settings as Gear, Undo2 } from "lucide-react";

function Settings({ user, setUser, dark, setDark, onSignOut }) {
  const [editing, setEditing] = useState(false);
  const [notifications, setNotifications] = useState(true);

  const rows = [
    {
      title: "Profile",
      text: "Artist name and account",
      icon: User,
      action: () => setEditing(!editing),
    },
    {
      title: "Notifications",
      text: notifications ? "Creative reminders · on" : "Creative reminders · off",
      icon: Bell,
      action: () => setNotifications(!notifications),
    },
    {
      title: "Appearance",
      text: dark ? "Dark mode · tap to switch" : "Light mode · tap to switch",
      icon: Sun,
      action: () => setDark(!dark),
    },
    { title: "Canvas settings", text: "Drawing preferences", icon: Gear, action: () => {} },
    { title: "Sign out", text: "Return to welcome", icon: Undo2, action: onSignOut },
  ];

  return (
    <div className="mx-auto max-w-2xl px-6 pb-32 pt-12">
      <div className="flex items-center gap-5 rounded-3xl bg-card p-8">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-line">
          <User size={26} />
        </div>
        <div>
          <p className="text-[10px] font-bold tracking-widest text-muted">CREATIVE PROFILE</p>
          <h2 className="font-serif text-2xl font-bold">{user}</h2>
          <p className="text-xs text-muted">Your canvas is ready when inspiration finds you.</p>
        </div>
      </div>

      {editing && (
        <input
          value={user}
          onChange={(e) => setUser(e.target.value)}
          placeholder="Artist name"
          className="mt-4 w-full rounded-xl border border-line bg-card px-4 py-3 text-sm outline-none"
        />
      )}

      <div className="mt-5 divide-y divide-line rounded-2xl border border-line bg-card">
        {rows.map(({ title, text, icon: Icon, action }) => (
          <button
            key={title}
            onClick={action}
            className="flex w-full items-center justify-between p-5 text-left"
          >
            <div className="flex items-center gap-4">
              <Icon size={18} />
              <div>
                <h3 className="font-serif text-sm font-bold">{title}</h3>
                <p className="text-xs text-muted">{text}</p>
              </div>
            </div>
            <ChevronRight size={16} />
          </button>
        ))}
      </div>
    </div>
  );
}

export default Settings;
