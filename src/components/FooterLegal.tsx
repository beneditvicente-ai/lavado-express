import Link from "next/link";

export function FooterLegal() {
  return (
    <p className="text-xs text-foreground-muted text-center py-2">
      <Link href="/terminos" className="underline hover:text-foreground transition-colors duration-200">
        Términos y condiciones
      </Link>
      {" · "}
      <Link href="/privacidad" className="underline hover:text-foreground transition-colors duration-200">
        Política de privacidad
      </Link>
    </p>
  );
}
