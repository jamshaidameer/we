export default function Contact() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-green-100 to-green-300 p-8 text-center">
      <h1 className="text-5xl font-bold text-green-800 mb-6">Contact Me</h1>
      <p className="max-w-xl text-lg text-gray-700 leading-relaxed">
        اگر آپ مجھ سے رابطہ کرنا چاہتے ہیں تو آپ مجھے 
        <span className="text-green-700 font-semibold"> email </span> یا 
        <span className="text-green-700 font-semibold"> phone </span> پر message کر سکتے ہیں۔  
        میں ہمیشہ نئے projects اور collaborations کے لیے available ہوں۔  
      </p>
      <div className="mt-6 space-y-2">
        <p className="text-lg font-semibold">📧 Email: jamshaidameer@gmail.com</p>
        <p className="text-lg font-semibold">📱 Phone: +92-3247739442</p>
      </div>
    </main>
  )
}
