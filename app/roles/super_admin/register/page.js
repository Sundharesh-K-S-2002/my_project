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
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      
      {/* Card */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">
        
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-semibold text-gray-800">
            Register
          </h1>
          <p className="text-sm text-gray-500">
            Create your account
          </p>
        </div>

        {/* Message */}
        {message.text && (
          <div
            className={cn(
              "mb-4 p-3 rounded text-sm text-center",
              message.type === "success"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            )}
          >
            {message.text}
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {fields.map((field, index) => (
              <div key={index}>
                
                {/* Label */}
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {field.label}
                </label>

                {/* Input */}
                {field.type === "select" ? (
                  <select
                    name={field.name}
                    value={formData[field.name] || ""}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    <option value="">Select {field.label}</option>
                    {field.options?.map((opt, i) => (
                      <option key={i} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type={field.type || "text"}
                    name={field.name}
                    value={formData[field.name] || ""}
                    placeholder={`Enter ${field.label?.toLowerCase()}`}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                )}
              </div>
            ))}

            {/* Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition"
            >
              {isSubmitting ? "Processing..." : "Register"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}