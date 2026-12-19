import UserButton from "./user-button"

export default function TopBar() {
  return (
    <nav className="sticky top-0 flex w-full flex-row justify-between bg-background px-12 py-4 shadow dark:shadow-zinc-700">
      <div>
        <span className="text-2xl">Task</span>
      </div>
      <div>
        <UserButton />
      </div>
    </nav>
  )
}
