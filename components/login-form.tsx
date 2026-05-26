import { cn } from "@/lib/utils"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  return (
    <form className={cn("flex flex-col gap-6", className)} {...props}>
      <FieldGroup>
        
        <FieldDescription className="text-center flex items-center justify-center gap-2">
         <Image
          src="/Facebook-logo2.png"
          alt="Meta"
          width={20}
          height={10}
        />
        </FieldDescription>


        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Iniciar sesion en Facebook  </h1>


        </div>
        <Field>
          <Input
            id="email"
            type="email"
            placeholder="correo electronico o numero de celular"
            required
            className="bg-background"
          />
        </Field>

        <Field>
          
          <Input
            id="password"
            type="password"
            placeholder="contraseña"
            required
            className="bg-background"
          />
        </Field>


        <Field>
          <Button type="submit">Iniciar sesion</Button>
        </Field>

        <Field>
          <Button type="submit">Olvidaste tu contraseña</Button>
        </Field>

        <Field>
          <Button type="submit">Crear una nueva cuenta</Button>
        </Field>
        <FieldDescription className="text-center flex items-center justify-center gap-2">
        
        <Image
          src="/meta- logo.webp"
          alt="Meta"
          width={20}
          height={10}
        />
        meta
        </FieldDescription>

      </FieldGroup>
    </form>
  )
}
