export default function About() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-blue-100 to-blue-300 p-8 text-center">
      <h1 className="text-5xl font-bold text-blue-800 mb-6">About Me</h1>
      <p className="max-w-2xl text-lg text-gray-700 leading-relaxed">
        میرا نام <strong>Jamshaid Ameer</strong> ہے اور میں ایک 
        <span className="text-blue-700 font-semibold"> Frontend Developer </span> ہوں۔  
        مجھے modern websites اور web applications بنانے کا شوق ہے۔  
        Next.js, React اور Tailwind CSS کے ساتھ clean اور responsive UI بنانا میرا specialty ہے۔
      </p>
    </main>
  )
}
