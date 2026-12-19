import Banner from "../atom/Banner";
import Input from "../atom/Input";
import Selector from "../atom/Selector";
import ToggleSimple from "../atom/ToggleSimple";
import SelectorInput from "./SelectorInput";
import { faIdCard } from "@fortawesome/free-solid-svg-icons";

/**
 * Página del formulario de inscripción de estudiantes.
 * Formulario de datos personales (por ejemplo: nombre, sexo y fecha de nacimiento).
 *
 * @componet
 * @param {object} props
 * @param {object} props.datos - Objeto de datos para la inscripción del estudiante.
 * @param {Event} props.manejarCambio - Guarda los datos recopilados desde los formularios.
 * @returns {JSX.Element}
 */

const PersonalDataFields = ({ datos, manejarCambio, mode }) => {
  const documentType = [
    { value: "V", label: "Venezolano" },
    { value: "CE", label: "Cédula estudiantil" },
  ];

  const genderSel = [
    { label: "Femenino", value: "F" },
    { label: "Masculino", value: "M" },
  ];

  return (
    <div className="space-y-4">
      {/* Toggle para estudiantes de procedencia de otras escuelas */}
      <div>
        {/*  {mode !== "edit" && (
          <ToggleSimple
            label={"¿Vienes de otra institución académica?"}
            name={"isNewEntry"}
            value={datos.isNewEntry}
            onChange={handleToggle}
          />
        )} */}
      </div>

      <div className="grid md:grid-cols-3 items-end gap-4">
        <div className="col-span-2 md:col-span-2">
          <SelectorInput
            id={"dni"}
            name={"documentType"}
            nameInput={"document"}
            placeholder={"32876354"}
            label={"Selecciona tipo de documento"}
            options={documentType}
            onChange={manejarCambio}
            valueSel={datos.documentType}
            valueInput={datos.document}
          />
        </div>
        <div className="col-span-2 md:col-span-1">
          <Input
            name={"birthDate"}
            label={"Fecha de nacimiento"}
            placeholder={"23/12/2002"}
            type={"date"}
            onChange={manejarCambio}
            value={datos.birthDate || ""}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 place-items-end gap-2 md:grid-cols-2">
        <Input
          name={"name"}
          label={"Nombre"}
          placeholder={"Juan"}
          onChange={manejarCambio}
          value={datos?.name}
        />
        <Input
          name={"lastName"}
          label={"Apellido"}
          placeholder={"Fernández"}
          onChange={manejarCambio}
          value={datos?.lastName}
        />
      </div>
      <div>
        <Selector
          name={"gender"}
          label={"Género / Sexo"}
          options={genderSel}
          onChange={manejarCambio}
          value={datos?.gender}
        />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 place-items-end gap-2">
        <Input
          name={"country"}
          label={"País de nacimiento"}
          placeholder={"España"}
          onChange={manejarCambio}
          value={datos?.country}
        />
        <Input
          name={"state"}
          label={"Estado"}
          placeholder={"Delta Amacuro"}
          onChange={manejarCambio}
          value={datos?.state}
        />
        <Input
          name={"municipality"}
          label={"Municipio"}
          placeholder={"Paz castillo"}
          onChange={manejarCambio}
          value={datos?.municipality}
        />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-2 place-items-end gap-2">
        <Input
          name={"email"}
          label={"Correo electrónico"}
          placeholder={"ejemplo@correo.com"}
          onChange={manejarCambio}
          value={datos?.email}
        />
        <Input
          name={"phone"}
          label={"Número de teléfono"}
          placeholder={"0424XXXXXXX"}
          onChange={manejarCambio}
          value={datos?.phone}
        />
      </div>
    </div>
  );
};

export default PersonalDataFields;
