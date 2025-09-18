export default function Services() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-purple-100 to-purple-300 p-8 text-center">
      <h1 className="text-5xl font-bold text-purple-800 mb-6">My Services</h1>
      <p className="max-w-2xl text-lg text-gray-700 leading-relaxed mb-8">
        میں اپنے clients کے لیے modern اور responsive websites provide کرتا ہوں۔  
        ہر website fast، secure اور mobile-friendly ہوتی ہے۔  
        نیچے میری main services دی گئی ہیں:
      </p>
      <ul className="space-y-4 text-left max-w-xl text-lg text-gray-800">
        <li>✅ Custom Website Development</li>
        <li>✅ Responsive Design (Mobile + Desktop)</li>
        <li>✅ React & Next.js Frontend Development</li>
        <li>✅ UI/UX Modern Styling with Tailwind CSS</li>
        <li>✅ Website Optimization & Performance</li>
      </ul>
    </main>
  )
}
