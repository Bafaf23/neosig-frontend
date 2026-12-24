"use client";
import Button from "@/components/atom/Button";
import Input from "@/components/atom/Input";
import InputPass from "@/components/atom/InputPass";
import Links from "@/components/atom/Links";
import {
  notifyRememberedUserChange,
  useRemember,
} from "@/context/RememberContext";
import Link from "next/link";
import { login } from "@/services/auth/login";
import { faArrowRotateBack } from "@fortawesome/free-solid-svg-icons";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-hot-toast";

export default function FromLogin() {
  const { rememberUser, hasRememberedUser, forgetUser } = useRemember();
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const credentials = {
    ...formData,
    email: hasRememberedUser ? rememberUser.email : formData.email,
    rememberMe: hasRememberedUser || formData.rememberMe,
  };

  const handleChange = (e) => {
    const { name, type, checked, value } = e.target;
    setFormData((formData) => ({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (!credentials.email) {
      toast.error("Los campos no pueden estar vacíos");
      setLoading(false);
      return;
    }

    try {
      const data = await login(credentials);

      if (data.error) {
        toast.error(data.error);
        setLoading(false);
        return;
      } else if (data.mustChangePassword === true) {
        sessionStorage.setItem("user", JSON.stringify(data));
        toast.loading("La contraseña debe ser cambiada");
        router.push("/force-password-change");
        toast.dismiss();
      } else {
        if (credentials.rememberMe) {
          const dataUser = {
            name: data?.user?.name,
            email: credentials.email,
          };
          localStorage.setItem("rememberedUser", JSON.stringify(dataUser));
          notifyRememberedUserChange();
        }
        sessionStorage.setItem("user", JSON.stringify(data));
        const role = data?.user?.role;

        toast.success("Inicio de sesión exitoso");

        if (
          role === "director" ||
          role === "gestion" ||
          role === "subdirector"
        ) {
          router.push(`/dashboard/administrador`);
        } else {
          router.push(`/dashboard/${role}`);
        }
      }
    } catch (error) {
      console.error(error);
      toast.error(
        "Ocurrió un error al intentar verificarte, inténtalo de nuevo.",
      );
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-4 space-y-2">
        {hasRememberedUser ? (
          <div className="flex items-center gap-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-tertiary dark:bg-primery text-white dark:text-zinc-100">
              <h2 className="text-2xl font-extrabold">
                {rememberUser.name.split("")[0]}
              </h2>
            </div>
            <div className="flex gap-2 mt-2">
              <h1 className="text-2xl font-extrabold text-zinc-800 dark:text-zinc-200 ">
                Hola,{" "}
                <span className="capitalize  text-primery dark:text-secundary">
                  {hasRememberedUser ? rememberUser.name : ""}
                </span>
                <p className="text-sm font-medium text-zinc-500 dark:text-zinc-300">
                  Nos alegra tenerte de vuelta.
                </p>
              </h1>
            </div>
          </div>
        ) : (
          <>
            <h1 className="mb-2 text-2xl text-center font-extrabold capitalize text-zinc-900 dark:text-white">
              Inicia sesión
            </h1>
            <p className="text-center text-zinc-400">
              Accede a tu cuenta y empieza la gestión
            </p>
          </>
        )}
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        {hasRememberedUser ? (
          <InputPass
            label="Contraseña"
            name="password"
            type="password"
            placeholder="••••••••"
            value={formData.password}
            onChange={handleChange}
          />
        ) : (
          <div className="space-y-5">
            <Input
              label="Correo Electrónico"
              name="email"
              type="email"
              placeholder="ejemplo@correo.com"
              value={formData.email}
              onChange={handleChange}
              className="bg-zinc-100"
            />

            <InputPass
              label="Contraseña"
              name="password"
              type="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              className="bg-zinc-100"
            />
          </div>
        )}
        <div className="flex justify-between mt-8 items-center gap-10">
          {hasRememberedUser ? (
            <Button
              classNameBtn="text-sm text-zinc-400 hover:text-secundary dark:text-secundary dark:hover:text-secundary cursor-pointer text-xs  md:text-base"
              onClick={forgetUser}
              icon={faArrowRotateBack}
            >
              {"Cambiar de Cuenta"}
            </Button>
          ) : (
            <>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 text-xs md:text-base">
                  <div className="relative flex items-center justify-center">
                    <input
                      type="checkbox"
                      id="remember"
                      name="rememberMe"
                      checked={formData.rememberMe}
                      onChange={handleChange}
                      className="peer appearance-none w-4 h-4 rounded border-2 border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 checked:bg-primery checked:border-primery focus:outline-none focus:ring-2 focus:ring-primery/30 transition-all cursor-pointer"
                    />
                    <svg
                      className="w-3 h-3 text-white absolute pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>

                  <label
                    htmlFor="remember"
                    className="text-zinc-500 dark:text-zinc-300 cursor-pointer select-none font-medium"
                  >
                    Recordarme
                  </label>
                </div>
              </div>
            </>
          )}

          <Links
            direction="/resetpass"
            className="text-xs md:text-base font-semibold text-primery hover:text-blue-600 dark:hover:text-cyan-300 text-center md:text-left gap-2"
            label={"¿Olvidaste tu contraseña?"}
          ></Links>
        </div>
        <Button
          classNameBtn="bg-secundary hover:bg-cyan-500 text-white py-4 w-full flex justify-center items-center gap-2 shadow-md dark:shadow-none"
          type="submit"
          disabled={loading}
        >
          {loading ? "Verificando..." : "Iniciar Sesión"}
        </Button>
      </form>
    </div>
  );
}
