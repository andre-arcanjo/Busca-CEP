interface Props {
    children: React.ReactNode
}

const Main = ({children} : Props) => {
    return (
        <main className="flex flex-col gap-5 bg-neutral-50 h-screen items-center justify-center">
            {children}
        </main>
    )
}

export { Main }