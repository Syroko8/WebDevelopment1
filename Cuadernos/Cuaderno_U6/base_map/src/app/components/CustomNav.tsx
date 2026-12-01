import Link from "next/link";

const CustomNav = () => {
    return (
    <nav className="flex gap-4 p-4">
      <Link href="/">Inicio</Link>
      <Link href="/mision">Misión</Link>
      <Link href="/bitacora">Bitácora</Link>
    </nav>
  );
}

export default CustomNav;