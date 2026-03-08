interface UserCardProps {
  name: string;
  role: string;
  avatarUrl?: string;
  fullName?: string;
}

export default function UserCard({ name, role, avatarUrl, fullName }: UserCardProps) {
  const imageSrc = avatarUrl ?? "/default-avatar.png";
  const isAdmin = role === "Administrator";
  
  return (
    <div className={`flex items-center space-x-4 p-4 rounded-lg border-3 mb-4 transition-all hover:shadow-lg ${
      isAdmin 
        ? 'bg-gradient-to-r from-purple-900 to-purple-800 border-yellow-400 shadow-yellow-400/50 shadow-lg' 
        : 'bg-gradient-to-r from-indigo-900 to-purple-900 border-yellow-300 shadow-yellow-300/30'
    }`}>
      <img
        src={imageSrc}
        alt={`${name}'s avatar`}
        className="w-16 h-16 rounded-full object-cover border-3 border-yellow-400 shadow-lg"
      />
      <div className="flex-1">
        <p className={`text-xl font-black uppercase tracking-wide ${isAdmin ? 'text-yellow-400' : 'text-yellow-300'}`}>
          {name}
        </p>
        {fullName && <p className="text-sm text-yellow-200 font-bold italic">{fullName}</p>}
        <p className={`text-sm font-bold uppercase ${isAdmin ? 'text-yellow-300' : 'text-yellow-200'}`}>
          ⚔️ {role}
        </p>
      </div>
    </div>
  );
}
