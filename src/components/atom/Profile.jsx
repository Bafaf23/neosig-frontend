import Link from "next/link";

export default function Profile({ user }) {
  const fullName = `${user?.name} ${user?.last_name}`;
  return (
    <Link href="/dashboard/profile" className="w-full cursor-pointer">
      <div className="flex items-center gap-2">
        {/* avatar */}
        <div className="w-10 h-10 p-2 rounded-full overflow-hidden flex items-center justify-center bg-primery">
          <span className="text-xl font-bold text-zinc-100">
            {user?.name.charAt(0)}
          </span>
        </div>

        <div className="flex flex-col tracking-wide">
          <span className="md:text-md text-md font-medium text-zinc-100 tracking-tight dark:text-zinc-300">
            {fullName}
          </span>

          <p className="text-xs text-zinc-400 dark:text-zinc-400">
            {user?.role}
          </p>
        </div>
      </div>
    </Link>
  );
}
