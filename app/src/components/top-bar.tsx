import UserButton from './user-button'

export default function TopBar() {
    return (
        <nav className='w-full shadow dark:shadow-zinc-700 py-4 px-12 flex flex-row justify-between '>
            <div>
                <span className='text-2xl'>Task</span>
            </div>
            <div>
                <UserButton />
            </div>
        </nav>
    )
}
