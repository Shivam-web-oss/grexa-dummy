// 'use client';

// import React, { useState } from "react";
// import { motion } from "framer-motion";
// import Link from "next/link";

// export default function SignupPage() {
//   const [form, setForm] = useState({
//     username: "",
//     email: "",
//     password: "",
//     mobile: "",
//     role: "user",
//   });

//   const handleChange = (e: any) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSignup = () => {
//     console.log("SIGNUP DATA:", form);
//     // later → API call
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-[#0b0f1a] px-6">

//       {/* neon bg */}
//       <div className="absolute top-0 left-0 w-72 h-72 bg-purple-500/20 blur-[120px]" />
//       <div className="absolute bottom-0 right-0 w-72 h-72 bg-pink-500/20 blur-[120px]" />

//       <motion.div
//         initial={{ opacity: 0, y: 40 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="relative w-full max-w-md p-[1px] rounded-2xl 
//                    bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400"
//       >
//         <div className="bg-[#0f172a]/95 rounded-2xl p-8">

//           <h2 className="text-2xl font-semibold text-white text-center">
//             Create Account
//           </h2>

//           <div className="mt-6 space-y-4">

//             <input
//               name="username"
//               placeholder="Username"
//               onChange={handleChange}
//               className="w-full p-3 rounded-lg bg-[#020617] border border-gray-700 text-white focus:border-purple-400 outline-none"
//             />

//             <input
//               name="email"
//               type="email"
//               placeholder="Email"
//               onChange={handleChange}
//               className="w-full p-3 rounded-lg bg-[#020617] border border-gray-700 text-white focus:border-pink-500 outline-none"
//             />

//             <input
//               name="password"
//               type="password"
//               placeholder="Password"
//               onChange={handleChange}
//               className="w-full p-3 rounded-lg bg-[#020617] border border-gray-700 text-white focus:border-cyan-400 outline-none"
//             />

//             <input
//               name="mobile"
//               placeholder="Mobile Number"
//               onChange={handleChange}
//               className="w-full p-3 rounded-lg bg-[#020617] border border-gray-700 text-white focus:border-purple-400 outline-none"
//             />

//             <select
//               name="role"
//               onChange={handleChange}
//               className="w-full p-3 rounded-lg bg-[#020617] border border-gray-700 text-white focus:border-pink-500 outline-none"
//             >
//               <option value="user">User</option>
//               <option value="delivery">Delivery Partner</option>
//               <option value="admin">Admin</option>
//             </select>

//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={handleSignup}
//               className="w-full py-3 rounded-lg font-medium text-white
//                          bg-gradient-to-r from-purple-500 to-pink-600
//                          shadow-[0_0_20px_rgba(168,85,247,0.6)]
//                          hover:shadow-[0_0_40px_rgba(168,85,247,1)]
//                          transition-all duration-300"
//             >
//               Sign Up
//             </motion.button>

//             <p className="text-gray-400 text-sm text-center mt-4">
//               Already have an account?
//               <Link href="/auth/login" className="ml-2 text-cyan-400 hover:underline">
//                 Login
//               </Link>
//             </p>

//           </div>
//         </div>
//       </motion.div>
//     </div>
//   );
// }
