"use client";

import Loading from "@/app/loading";
import Progress from "@/components/atom/Progress";
import Information from "@/components/atom/Information";
import TableInsti from "@/components/molecules/TableInsti";
import InfoCard from "@/components/atom/InfoCard";
import AccessDenied from "@/components/molecules/AccessDenied";
import HeaderDashbord from "@/components/molecules/HeaderDashbord";
import { getLapseActive } from "@/services/lapse/getLapseActive";
import {
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  PieChart,
  Pie,
  XAxis,
  YAxis,
  Bar,
} from "recharts";
import { useAuth } from "@/context/AuthContext";
import { metricsAdmin } from "@/services/metrics/metricsSudo";
import {
  faA,
  faBook,
  faCalendar,
  faClock,
  faCode,
  faFilePen,
  faSpider,
  faSpinner,
  faToiletPaperAlt,
  faUser,
  faUserTie,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";
import { faGratipay, faOpera } from "@fortawesome/free-brands-svg-icons";
import { faGraduationCap } from "@fortawesome/free-solid-svg-icons/faGraduationCap";

export default function AdminPage() {
  const { user, loading: authLoading } = useAuth();

  const [metrics, setMetrics] = useState(null);
  const [momento, setMomento] = useState(null);
  const [dataLoading, setDataLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardMetrics = async () => {
      try {
        await metricsAdmin().then((data) => setMetrics(data));
        await getLapseActive().then((data) => setMomento(data.data));
      } catch (error) {
        console.error(
          "❌ [SIGACE UI]: Error recuperando métricas del panel administrativo:",
          error,
        );
      } finally {
        setDataLoading(false);
      }
    };

    fetchDashboardMetrics();
  }, [user, authLoading]);

  const totalMale = (metrics?.gender || []).reduce(
    (acc, item) => acc + (Number(item.male) || 0),
    0,
  );

  const totalFemale = (metrics?.gender || []).reduce(
    (acc, item) => acc + (Number(item.female) || 0),
    0,
  );

  const genderPieData = [
    { name: "Masculino", value: totalMale, fill: "#0044db" },
    { name: "Femenino", value: totalFemale, fill: "#00d8f6" },
  ];

  if (authLoading || dataLoading) return <Loading />;

  const sectionStatusData = [
    { label: "4to Año", percentage: 96 },
    { label: "5to Año", percentage: 92 },
    { label: "3er Año", percentage: 88 },
    { label: "1er Año", percentage: 90 },
    { label: "2do Año", percentage: 20 },
  ];

  if (
    !user ||
    user.user.role == "estudiantes" ||
    user.user.role == "profesores"
  )
    return <AccessDenied />;

  return (
    <section className="space-y-2">
      <HeaderDashbord
        nameI="Panel Adminstrativo"
        period={user?.user.period}
        moment={momento?.name}
      />
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 px-5 py-2">
        <InfoCard
          label="Total de estudiantes"
          value={metrics?.students || 0}
          icon={faUsers}
          colorClass="text-emerald-600 dark:text-emerald-400"
          description="Alumnos inscritos en el período"
        />

        <InfoCard
          label="Total de secciones"
          value={metrics?.sections || 0}
          icon={faBook}
          colorClass="text-blue-600 dark:text-blue-400 backdrop-blur-md"
          description="Divisiones de aula activas"
        />

        <InfoCard
          label="Total de docentes activos"
          value={metrics?.teachers || 0}
          icon={faUserTie}
          colorClass="text-purple-600 dark:text-purple-400"
          description="Personal docente registrado"
        />

        <InfoCard
          label="Pensum académico"
          value={metrics?.subject || 0}
          icon={faFilePen}
          colorClass="text-amber-600 dark:text-amber-400 backdrop-blur-md"
          description="Asignaturas base cargadas"
        />
        <InfoCard
          label="Grados de formacion"
          value={metrics?.years || 0}
          icon={faGraduationCap}
          colorClass="text-indigo-600 dark:text-indigo-400 backdrop-blur-md"
          description={metrics?.planStudyn.study_plan.name}
        />
      </section>
      <section className="grid grid-cols-4 gap-5 p-5 ">
        <div className="bg-white p-5 rounded-2xl shadow border border-zinc-200">
          <div className="flex gap-5 items-center ">
            <h2 className="text-xl text-tertiary font-bold">
              Total de estudiantes por género
            </h2>
            <Information
              title="¿Estudiantes por sexo o genero?"
              message="Aqui veras la cantida de estudiantes por el sexo registrado al monmento de su inscrpcion del ultimo periodo y el perido actual."
            />
          </div>

          <ResponsiveContainer width="100%" height="85%">
            <PieChart>
              <Pie
                data={genderPieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              />
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow border border-zinc-200 col-span-2">
          <div className="flex items-center gap-5 mb-4">
            <h2 className="text-xl text-tertiary font-bold">
              Estudiantes aplazados, aprobados y reprobados
            </h2>
            <Information
              title="Métrica académica"
              message="Visualiza la condición académica general de los estudiantes a lo largo de los períodos registrados."
            />
          </div>

          <BarChart
            width={700}
            height={250}
            data={metrics?.enrollmentPA || []}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="period" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Legend />
            <Bar
              dataKey="aplazados"
              fill="#00d8f6"
              name="Apalzados"
              radius={[4, 4, 0, 0]}
            />
            <Bar
              dataKey="reprobados"
              fill="#fc5203"
              name="Reprobados"
              radius={[5, 6, 0, 0]}
            />
            <Bar
              dataKey="aprobados"
              fill="#0044db"
              name="Aprobados"
              radius={[5, 6, 0, 0]}
            />
          </BarChart>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow border border-zinc-200">
          <div className="flex items-center gap-5 mb-4">
            <h2 className="text-xl text-tertiary font-bold">
              Estado de secciones
            </h2>
            <Information
              title="¿Estado de secciones?"
              message="Visualiza la carga de notas por secciones de 1ero a 5to."
            />
          </div>
          <Progress />
        </div>

        <div className="col-span-4">
          <TableInsti
            titelTable={[
              { name: "Log", icon: faCode },
              { name: "Fecha", icon: faCalendar },
              { name: "Usuario", icon: faUser },
              { name: "Operacion", icon: faSpinner },
              { name: "Momento", icon: faClock },
              { name: "Estatus", icon: faA },
            ]}
          />
        </div>
      </section>
    </section>
  );
}
