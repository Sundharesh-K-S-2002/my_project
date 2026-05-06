// 'use client";'

// async function getFields() {
//   const res = await fetch("http://localhost:3000/api/auth/register", {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify({ type: "getFields" }),
//     cache: "no-store",
//   });

//   const data = await res.json();

//   return data.fields;
// }

// export default async function Page() {
//   const fields = await getFields();

//   return (
//     <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow"></div>
   
//   );
// }


//----------------------------------------- working code now-----------------------------------------


// "use client";

// import { useEffect, useState } from "react";
// import { cn } from "../../../lib/utils";

// export default function RegisterPage() {
//   const [fields, setFields] = useState([]);
//   const [formData, setFormData] = useState({});
//   const [loading, setLoading] = useState(true);

//   // ✅ Fetch fields from backend
//   useEffect(() => {
//     const fetchFields = async () => {
//       try {
//         const res = await fetch("/api/auth/register", {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({ type: "getFields" }),
//         });

//         const data = await res.json();
//         console.log("FIELDS:", data);

//         setFields(data.fields || []);
//       } catch (err) {
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchFields();
//   }, []);

//   // ✅ Handle input change
//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   // ✅ Submit form
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const res = await fetch("/api/auth/register", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(formData), // 🔥 IMPORTANT (no type here)
//     });

//     const data = await res.json();
//     console.log(data);

//     if (data.error) {
//       alert(data.error);
//     } else {
//       alert(data.message);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
//       <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-6">
        
//         <h1 className="text-2xl font-semibold mb-6 text-center">
//           Super Admin Register
//         </h1>

//         {loading ? (
//           <p className="text-center text-gray-500">Loading form...</p>
//         ) : (
//           <form onSubmit={handleSubmit} className="space-y-4">
            
//             {fields.map((field, index) => (
//               <div key={index} className="flex flex-col gap-1">
                
//                 {/* Label */}
//                 <label className="text-sm font-medium text-gray-700">
//                   {field.label}
//                 </label>

//                 {/* Select */}
//                 {field.type === "select" ? (
//                   <select
//                     name={field.name}
//                     onChange={handleChange}
//                     className={cn(
//                       "border rounded-lg px-3 py-2 text-sm bg-white",
//                       "focus:outline-none focus:ring-2 focus:ring-black"
//                     )}
//                   >
//                     <option value="">Select {field.label}</option>

//                     {/* 🔥 Your backend gives array like ["India","USA"] */}
//                     {field.options?.map((opt, i) => (
//                       <option key={i} value={opt}>
//                         {opt}
//                       </option>
//                     ))}
//                   </select>
//                 ) : (
//                   <input
//                     type={field.type || "text"}
//                     name={field.name}
//                     placeholder={`Enter ${field.label}`}
//                     onChange={handleChange}
//                     className={cn(
//                       "border rounded-lg px-3 py-2 text-sm",
//                       "focus:outline-none focus:ring-2 focus:ring-black"
//                     )}
//                   />
//                 )}
//               </div>
//             ))}

//             {/* Submit Button */}
//             <button
//               type="submit"
//               className="w-full bg-black text-white py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition"
//             >
//               Register
//             </button>
//           </form>
//         )}
//       </div>
//     </div>
//   );
// }

// const res = await fetch("http://localhost:3000/api/auth/register",

"use client";

import { useEffect, useState } from "react";
import { cn } from "../../../lib/utils";
import { Mail, Lock, User } from "lucide-react";

export default function RegisterPage() {
  const [fields, setFields] = useState([]);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  // Fetch fields
  useEffect(() => {
    const fetchFields = async () => {
      try {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ type: "getFields" }),
        });

        const data = await res.json();
        setFields(data.fields || []);
      } catch (err) {
        console.error(err);
        setMessage({ type: "error", text: "Failed to load form fields" });
      } finally {
        setLoading(false);
      }
    };

    fetchFields();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    if (message.text) setMessage({ type: "", text: "" });
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage({ type: "", text: "" });

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.error) {
        setMessage({ type: "error", text: data.error });
      } else {
        setMessage({
          type: "success",
          text: data.message || "Registration successful!",
        });
        setFormData({});
      }
    } catch (err) {
      setMessage({
        type: "error",
        text: "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 px-4">

  {/* Card */}
  <div className="w-full max-w-xl bg-white rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.08)] p-10 border border-gray-200">
    
    {/* Header */}
    <div className="text-center mb-8">
      <h1 className="text-4xl font-bold text-blue-600 tracking-tight">
        Create Account
      </h1>
      <p className="text-gray-500 mt-2 text-sm">
        Get started with your account 🚀
      </p>
    </div>

    {/* Form */}
    <form className="space-y-5">

      {fields.map((field, index) => (
        <div key={index} className="space-y-1">
          
          {/* Label */}
          <label className="text-sm font-medium text-gray-700">
            {field.label}
          </label>

          {/* Input */}
          <div className="flex items-center rounded-xl border border-gray-300 bg-white px-4 py-2.5 
                          shadow-sm transition-all duration-200
                          focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">
            
            {/* Icon (clean style) */}
            <span className="text-gray-400 mr-3">
              {field.name === "email" && "✉️"}
              {field.name === "password" && "🔒"}
              {field.name === "name" && "👤"}
              {field.name === "phone" && "📱"}
              {!["email","password","name","phone"].includes(field.name) && "🧾"}
            </span>

            {field.type === "select" ? (
              <select
                name={field.name}
                value={formData[field.name] || ""}
                onChange={handleChange}
                className="w-full bg-transparent outline-none text-sm text-gray-800"
              >
                <option value="">Select {field.label}</option>
                {field.options?.map((opt, i) => (
                  <option key={i} value={opt}>{opt}</option>
                ))}
              </select>
            ) : (
              <input
                type={field.type || "text"}
                name={field.name}
                value={formData[field.name] || ""}
                placeholder={`Enter ${field.label.toLowerCase()}`}
                onChange={handleChange}
                className="w-full bg-transparent outline-none text-sm text-gray-800 placeholder-gray-400"
              />
            )}
          </div>
        </div>
      ))}

      {/* Button */}
      <button
        type="submit"
        className="w-full py-3 rounded-xl font-semibold text-white text-sm
                   bg-gradient-to-r from-blue-600 to-indigo-600
                   hover:from-blue-700 hover:to-indigo-700
                   shadow-md hover:shadow-lg
                   transition-all duration-300 active:scale-[0.98]"
      >
        Create Account
      </button>

      {/* Footer */}
      <p className="text-center text-sm text-gray-500">
        Already have an account?
        <span className="text-blue-600 font-medium cursor-pointer hover:underline ml-1">
          Login
        </span>
      </p>

    </form>
  </div>
</div>
);
}