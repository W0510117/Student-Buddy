import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col p-24">
      
      {/* Top Navigation */}
      <nav className="mb-10">
        <ul className="flex gap-6 justify-center">
          <li>
            <a href="/dashboard" className="text-blue-500 hover:underline">
              Go to Dashboard
            </a>
          </li>
          <li>
            <a href="/schedule" className="text-blue-500 hover:underline">
              Schedule
            </a>
          </li>
          <li>
            <a href="/tasks" className="text-blue-500 hover:underline">
              Tasks
            </a>
          </li>
          <li>
            <a href="/events" className="text-blue-500 hover:underline">
              Events
            </a>
          </li>
          <li>
            <a href="/profile" className="text-blue-500 hover:underline">
              Profile
            </a>
          </li>
          <li>
            <a href="/settings" className="text-blue-500 hover:underline">
              Settings
            </a>
          </li>
        </ul>
      </nav>

      {/* Center Content */}
      <div className="flex flex-col items-center justify-center flex-1 space-y-6">
        <h1 className="text-4xl font-bold">Welcome to Student Buddy!</h1>
        <p className="text-lg">Your personal assistant for all things student life.</p>

        <Image
          src="/student-buddy-logo.png"
          alt="Student Buddy Logo"
          width={200}
          height={200}
        />
      </div>

    </main>
  );
}
