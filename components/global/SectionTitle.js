export default function SectionTitle({ label, className }) {
  return (
    <div className={`${className} flex flex-row items-center `}>
      <span
        className="px-6 py-2 text-lg font-semibold tracking-wider rounded-md 
           bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900
           "
      >
        {label}
      </span>

      <span className="h-0.5 w-40 bg-neutral-900 dark:bg-neutral-200"></span>
    </div>
  );
}
