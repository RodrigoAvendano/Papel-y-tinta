import { BookOpen, Heart, Menu, Search, ShoppingCart, User } from 'lucide-react'
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from '../ui/navigation-menu'
import { menuCategories } from '../../data/booksData'
import { toast } from '../../hooks/use-toast'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useState } from 'react'
import { Sheet, SheetClose, SheetContent, SheetTrigger } from '../ui/sheet'

function Header() {

    const [isSearchOpen, setIsSearchOpen] = useState(false);

    const handleAction = (action: string) => {
        toast({
            title: action,
            description: "Esta función estará disponible próximamente.",
        });
    }

    return (
        <header className='sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60'>
            <div className="container mx-auto px-4">
                {/* Barra superior*/}
                <div className="flex h-16 items-center justify-between gap-4 lg:h-20">
                    {/*Logo*/}
                    <a href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
                        <BookOpen className='h-8 w-8 text-primary' aria-hidden='true' />
                        <span className="font-serif text-xl font-semibold tracking-tight text-foreground lg:text-2xl">
                            Papel & Tinta
                        </span>
                    </a>
                    {/* Navegación */}
                    <nav className='hidden lg:flex lg:flex-1 lg:justify-center' aria-label='Navegación principal'>
                        <NavigationMenu>
                            <NavigationMenuList>
                                <NavigationMenuItem>
                                    <NavigationMenuTrigger className='bg-transparent font-medium'>
                                        Libros
                                    </NavigationMenuTrigger>
                                    <NavigationMenuContent>
                                        <ul className='grid w-48 gap-1 p-2'>
                                            {menuCategories.libros.map((category => (
                                                <li key={category.name}>
                                                    <NavigationMenuLink asChild>
                                                        <a href={category.href}
                                                            className='block rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground'
                                                            onClick={(e) => {
                                                                e.preventDefault();
                                                                handleAction(`Navegando a ${category.name}`);
                                                            }}>
                                                            {category.name}
                                                        </a>
                                                    </NavigationMenuLink>
                                                </li>
                                            )))}
                                        </ul>
                                    </NavigationMenuContent>
                                </NavigationMenuItem>

                                <NavigationMenuItem>
                                    <NavigationMenuTrigger className="bg-transparent font-medium">
                                        E-books / Audiolibros
                                    </NavigationMenuTrigger>
                                    <NavigationMenuContent>
                                        <ul className="grid w-48 gap-1 p-2">
                                            {menuCategories.ebooks.map((category) => (
                                                <li key={category.name}>
                                                    <NavigationMenuLink asChild>
                                                        <a
                                                            href={category.href}
                                                            className="block rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground"
                                                            onClick={(e) => {
                                                                e.preventDefault();
                                                                handleAction(`Navegando a ${category.name}`);
                                                            }}
                                                        >
                                                            {category.name}
                                                        </a>
                                                    </NavigationMenuLink>
                                                </li>
                                            ))}
                                        </ul>
                                    </NavigationMenuContent>
                                </NavigationMenuItem>

                                <NavigationMenuItem>
                                    <NavigationMenuLink
                                        href="/sucursales"
                                        className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            handleAction("Navegando a Sucursales");
                                        }}
                                    >
                                        Sucursales
                                    </NavigationMenuLink>
                                </NavigationMenuItem>

                                <NavigationMenuItem>
                                    <NavigationMenuLink
                                        href="/contacto"
                                        className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            handleAction("Navegando a Contacto");
                                        }}
                                    >
                                        Contacto
                                    </NavigationMenuLink>
                                </NavigationMenuItem>

                            </NavigationMenuList>
                        </NavigationMenu>
                    </nav>

                    {/* Search Bar - Desktop */}
                    <div className="hidden flex-1 max-w-md lg:flex">
                        <div className="relative w-full">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                            <Input
                                type="search"
                                placeholder="Buscar libros, autores..."
                                className="w-full pl-10 pr-4"
                                aria-label="Buscar libros"
                            />
                        </div>
                    </div>
                    {/* Actions */}
                    <div className="flex items-center gap-1 lg:gap-2">
                        {/* Mobile Search Toggle */}
                        <Button
                            variant="ghost"
                            size="icon"
                            className="lg:hidden"
                            onClick={() => setIsSearchOpen(!isSearchOpen)}
                            aria-label="Buscar"
                        >
                            <Search className="h-5 w-5" />
                        </Button>

                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleAction("Abriendo favoritos")}
                            aria-label="Ver favoritos"
                        >
                            <Heart className="h-5 w-5" />
                        </Button>

                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleAction("Abriendo carrito")}
                            aria-label="Ver carrito de compras"
                        >
                            <ShoppingCart className="h-5 w-5" />
                        </Button>

                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleAction("Iniciando sesión")}
                            aria-label="Iniciar sesión"
                        >
                            <User className="h-5 w-5" />
                        </Button>

                        {/* Mobile Menu */}
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Abrir menú">
                                    <Menu className="h-5 w-5" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="right" className="w-80 overflow-y-auto">
                                <nav className="flex flex-col gap-4 pt-8" aria-label="Menú móvil">
                                    <div className="space-y-2">
                                        <p className="font-serif text-lg font-semibold text-foreground">Libros</p>
                                        {menuCategories.libros.map((category) => (
                                            <SheetClose key={category.name} asChild>
                                                <a
                                                    href={category.href}
                                                    className="block py-2 pl-4 text-muted-foreground transition-colors hover:text-foreground"
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        handleAction(`Navegando a ${category.name}`);
                                                    }}
                                                >
                                                    {category.name}
                                                </a>
                                            </SheetClose>
                                        ))}
                                    </div>

                                    <div className="space-y-2">
                                        <p className="font-serif text-lg font-semibold text-foreground">E-books / Audiolibros</p>
                                        {menuCategories.ebooks.map((category) => (
                                            <SheetClose key={category.name} asChild>
                                                <a
                                                    href={category.href}
                                                    className="block py-2 pl-4 text-muted-foreground transition-colors hover:text-foreground"
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        handleAction(`Navegando a ${category.name}`);
                                                    }}
                                                >
                                                    {category.name}
                                                </a>
                                            </SheetClose>
                                        ))}
                                    </div>

                                    <SheetClose asChild>
                                        <a
                                            href="/sucursales"
                                            className="block py-2 font-serif text-lg font-semibold text-foreground"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                handleAction("Navegando a Sucursales");
                                            }}
                                        >
                                            Sucursales
                                        </a>
                                    </SheetClose>

                                    <SheetClose asChild>
                                        <a
                                            href="/contacto"
                                            className="block py-2 font-serif text-lg font-semibold text-foreground"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                handleAction("Navegando a Contacto");
                                            }}
                                        >
                                            Contacto
                                        </a>
                                    </SheetClose>
                                </nav>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>
                {/* Mobile Search Bar */}
                {isSearchOpen && (
                    <div className="border-t border-border pb-4 pt-2 lg:hidden">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                            <Input
                                type="search"
                                placeholder="Buscar libros, autores..."
                                className="w-full pl-10 pr-4"
                                aria-label="Buscar libros"
                                autoFocus
                            />
                        </div>
                    </div>
                )}
            </div>
        </header>
    )
}

export default Header