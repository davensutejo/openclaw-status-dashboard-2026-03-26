import StatusCard from '../components/StatusCard'

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">
      <h1 className="text-4xl font-bold mb-8">OpenClaw Status Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatusCard title="System Memory" value="78%" status="healthy" />
        <StatusCard title="Daily Tokens" value="1,240" status="healthy" />
        <StatusCard title="Active Tasks" value="3" status="healthy" />
      </div>
    </main>
  )
}
