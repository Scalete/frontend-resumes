import cn from "classnames";

type Props = {
  radius: number;
  isHighlighted: boolean;
  orbitFlattening: number;
};

export default function Orbit({
  radius,
  isHighlighted,
  orbitFlattening,
}: Props) {
  return (
    <div
      className={cn(
        "rounded-[50%] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 transition-[border-color,box-shadow] duration-200",
        {
          "border border-slate-500/70": !isHighlighted,
          "border-2 border-blue-400 shadow-[0_0_15px_rgba(96,165,250,0.7)]":
            isHighlighted,
        },
      )}
      style={{
        width: radius * 2,
        height: radius * 2 * orbitFlattening,
      }}
      aria-hidden="true"
    ></div>
  );
}
