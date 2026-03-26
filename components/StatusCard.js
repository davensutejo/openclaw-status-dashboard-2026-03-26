export default function StatusCard({ title, value, status }) {
  return (
    <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
      <h2 className="text-sm font-medium text-slate-400">{title}</h2>
      <p className="mt-2 text-2xl font-bold">{value}</p>
      <span className={`inline-block mt-2 px-2 py-1 rounded text-xs ${status === 'healthy' ? 'bg-green-900 text-green-300' : 'bg-red-900 text-red-300'}`}>
        {status}
      </span>
    </div>
  )
}