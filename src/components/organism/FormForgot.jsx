"use client";
import Button from "@/components/atom/Button";
import Input from "@/components/atom/Input";
import { faKey, faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-hot-toast";

export default function FormForgot() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ email: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email) {
      toast.error("El campo de correo electrónico es obligatorio");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/forgotPassword`,
        { email: formData.email },
      );

      const data = await response.data;

      if (data.success === false) {
        toast.success(data.message);
        setLoading(false);
        return;
      } else {
        toast.success(data.message);
        setFormData({ email: "" });
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response.data.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full space-y-5">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl  font-extrabold text-tertiary tracking-tight">
          Recupera tu acceso
        </h1>
        {/* Botón para volver al login */}
        <p className="text-sm font-medium text-slate-500 dark:text-slate-300 leading-relaxed">
          Ingresa tu correo electrónico registrado. Te enviaremos las
          instrucciones necesarias para restablecer tu contraseña de forma
          segura.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          label="Correo Electrónico"
          name="email"
          type="email"
          placeholder="ejemplo@correo.com"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <Button
          classNameBtn="w-full bg-secundary hover:bg-cyan-600 text-white py-4 rounded-2xl font-bold transition-all flex justify-center items-center gap-2"
          icon={faKey}
          type="submit"
          disabled={loading}
        >
          {loading ? "Enviando..." : "Enviar Enlace de Recuperación"}
        </Button>
      </form>
    </div>
  );
}
