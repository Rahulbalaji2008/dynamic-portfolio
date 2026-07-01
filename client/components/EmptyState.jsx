export default function EmptyState({ title = 'Nothing here yet', text = 'Add content from the dashboard.' }) {
  return (
    <div className="glass rounded-lg p-8 text-center">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-slate-400">{text}</p>
    </div>
  );
}
