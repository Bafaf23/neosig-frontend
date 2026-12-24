import { faCircleInfo } from "@fortawesome/free-solid-svg-icons";
import Icon from "./Icon";
export default function Information({ title, message, indication }) {
  return (
    <div className="inline-block relative cursor-pointer group">
      <Icon icon={faCircleInfo} className="text-zinc-300" />

      <div className="absolute hidden group-hover:block bg-white border border-zinc-200 z-20 p-5 rounded-2xl text-sm shadow w-max max-w-xs space-y-2 top-10 -left-50">
        {title && <h2 className="text-xl font-bold text-tertiary">{title}</h2>}
        {message && <p>{message}</p>}
        {indication && (
          <ul>
            <li>{indication}</li>
          </ul>
        )}
      </div>
    </div>
  );
}
