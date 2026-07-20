interface TagProps {
  label: string;
}

export default function Tag({ label }: TagProps) {
  return (
    <span className="inline-block bp-label px-2 py-1 rounded-[2px] border border-line text-muted">
      {label}
    </span>
  );
}
