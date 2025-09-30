"use client";

import { useEffect } from "react";
import React, { useState } from "react";
import Container from "../components/Container";
import Navbar from "../components/navbar";
import Footer from "../components/Footer"
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter, redirect } from "next/navigation";
import { useSession } from "next-auth/react";

function LoginPage() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const router = useRouter();

    const { data: session } = useSession();
    useEffect(() => {
        if (session) { router.replace("welcome");
    }
    }, [session, router]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            const res = await signIn("credentials", {
                email,
                password,
                redirect: false,
            });

            if (res.error) {
                setError("Invalid credentials");
                return;
            }

            router.replace("welcome");
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div>
            <Navbar />
            <div className="flex-glow">
                <div className="flex justify-center items-center">
                    <div className="w-[400px] shadow-xl p-10 mt-5 rounded-xl">
                        <h3> Login Page </h3>
                        <hr className="my-3" />
                        <form onSubmit = {handleSubmit}>
                            <input className="block-bg-gray-300 p-2 my-2 rounded-md"
                                onChange={(e) => setEmail(e.target.value)}
                                type="email"
                                placeholder = "Enter Your Email" />
                            <input className="block-bg-gray-300 p-2 my-2 rounded-md"
                                onChange={(e) => setPassword(e.target.value)}
                                type="password"
                                placeholder = "Enter Your Password" />
                            <button
                                type="submit" className="bg-green-500 text-white border py-2 px-3 rounded text-lg my-2">
                                Sign In
                            </button>
                        </form>
                        <hr className = "my-3" />
                        <p> Already have an account? Go To {" "} <Link href = "/register" className="text-blue-500 hover:underline">
                            Register </Link> {" "} Page
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LoginPage;