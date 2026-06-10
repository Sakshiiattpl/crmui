"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

import { login } from "@/features/auth/services/authservices";
import { storage } from "@/lib/storage";

import { useAppDispatch } from "@/redux/hooks";
import { loginSuccess } from "@/redux/slice/authSlice";

export default function LoginForm() {
  const router = useRouter();

  const dispatch =
    useAppDispatch();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response =
        await login({
          email,
          password,
        });

      storage.setToken(
        response.accessToken
      );

      dispatch(
        loginSuccess({
          user: response.user,
          token:
            response.accessToken,
        })
      );

      router.push("/dashboard");
    } catch (error) {
      console.error(error);
      alert("Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4"
    >
      <Input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) =>
          setEmail(e.target.value)
        }
      />

      <Input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) =>
          setPassword(
            e.target.value
          )
        }
      />

      <Button
        type="submit"
        disabled={loading}
      >
        {loading
          ? "Logging in..."
          : "Login"}
      </Button>
    </form>
  );
}