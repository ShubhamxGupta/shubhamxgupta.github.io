export default function PageHeader({title, intro}: Readonly<{title: string; intro: string}>) {
    return (
        <header className="fade-up mb-12">
            <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
            <p className="mt-4 max-w-2xl text-muted sm:text-lg">{intro}</p>
        </header>
    );
}
