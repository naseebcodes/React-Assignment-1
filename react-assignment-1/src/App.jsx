function App() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-slate-100" p-5>
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8">
        {/*Name */}
        <h1 className="text-3xl font-bold text-blue-700 mb-4 text-center">Naseeb Ullah</h1>
        <p className="text-center leading-7">
          Hello everyone, this is me Naseeb Ullah i am BSCS Student in 3rd samester, and i am very interested in
          programming and coding and my future planing is i will become a lecture in future Insha Allah.
        </p>
        <h2 className="font-bold text-xl text-gray-800 mb-3">My Skills</h2>
        <ul className="grid grid-cols-2 gap-3">
          <li className="bg-blue-100 text-blue-700 rounded-lg text-center p-3 font-bold">HTML</li>
          <li className="bg-blue-100 text-blue-700 rounded-lg text-center p-3 font-bold">CSS</li>
          <li className="bg-blue-100 text-blue-700 rounded-lg text-center p-3 font-bold">JavaScript</li>
          <li className="bg-blue-100 text-blue-700 rounded-lg text-center p-3 font-bold">SQL</li>
        </ul>
        <footer className="border-t mt-7 tp-4 text-center">
          <p> © 2026 Naseeb Ullah. All Rights Reserved.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
