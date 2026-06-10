import LoginForm from "@/features/auth/components/LoginForm";

export default function LoginPage() {
  return (
    <div className="w-full max-w-md">
      <div className="rounded-3xl border border-gray-200 bg-white p-10 shadow-xl">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-[#7E3285]">
            ATTPL
          </h1>

          <p className="mt-2 text-gray-500">
            Enterprise Management Platform
          </p>
        </div>

        <LoginForm />
      </div>
    </div>
  );
}