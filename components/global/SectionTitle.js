export default function SectionTitle({ label, className }) {
  return (
    <div className={`${className} flex flex-row justify-center items-center`}>
      <span className="h-0.5 w-40 bg-rich-black-1"></span>
      <p
        className="w-auto px-4 py-2 text-xl font-semibold rounded-md 
           bg-rich-black-1 text-vivid-yellow-8"
      >
        {label}
      </p>

      <span className="h-0.5 w-40 bg-rich-black-1"></span>
    </div>
  );
}
