export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hidden bg-[#7E3285] lg:flex lg:flex-col lg:justify-center lg:px-20">
        <h1 className="mb-4 text-5xl font-bold text-white">
          ATTPL
        </h1>

        <p className="max-w-md text-lg text-purple-100">
          CRM, EMS, Finance, Agritech,
          Investor Relations, Marketplace
          and AI Automation in one platform.
        </p>
      </div>

      <div className="flex items-center justify-center bg-gray-50 p-6">
        {children}
      </div>
    </div>
  );
}