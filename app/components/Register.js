"use client";

import { useState } from "react";
import { Input } from "../components/ui/Input";
import { Select } from "../components/ui/Select";

export default function Register({ fields = [] }) {
  const [formData, setFormData] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="max-w-md mx-auto bg-white shadow-md rounded-xl p-6">
      
      <h2 className="text-xl font-bold text-center mb-4">
        Register
      </h2>

      <form className="space-y-4">
        {fields.map((field, i) => (
          <div key={i}>
            
            {field.name === "region" ? (
              <Select
                label={field.label}
                name={field.name}
                options={["India", "China", "USA", "UK"]}
                onChange={handleChange}
              />
            ) : (
              <Input
                label={field.label}
                type={field.type}
                name={field.name}
                placeholder={`Enter ${field.label}`}
                onChange={handleChange}
              />
            )}

          </div>
        ))}
      </form>
    </div>
  );
}




// "use client";

// import { useState } from "react";

// export default function Register({ fields = [] }) {
//   const [formData, setFormData] = useState({});

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     await fetch("/api/auth/register", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(formData),
//     });

//     console.log("Submitted:", formData);
//   };

//   return (
//     <div className="max-w-md mx-auto bg-white shadow-md rounded-lg p-6">
      
//       <h2 className="text-xl font-bold mb-4 text-center">
//         Register
//       </h2>

//       <form onSubmit={handleSubmit} className="space-y-4">
//         {Array.isArray(fields) &&
//           fields.map((field, i) => (
//             <div key={i} className="flex flex-col">
              
//               <label className="mb-1 text-sm font-medium">
//                 {field.label}
//               </label>

//               {/* ✅ REGION மட்டும் dropdown */}
//               {field.name === "region" ? (
//                 <select
//                   name={field.name}
//                   onChange={handleChange}
//                   value={formData[field.name] || ""}
//                   className="border p-2 rounded w-full"
//                 >
//                   <option value="">Select Region</option>
//                   <option value="India">India</option>
//                   <option value="China">China</option>
//                   <option value="USA">USA</option>
//                   <option value="UK">UK</option>
//                 </select>
//               ) : (
//                 <input
//                   type={field.type}
//                   name={field.name}
//                   placeholder={field.label}
//                   onChange={handleChange}
//                   className="border p-2 rounded w-full"
//                 />
//               )}
//             </div>
//           ))}

//         <button className="bg-blue-500 text-white px-4 py-2 rounded w-full">
//           Register
//         </button>
//       </form>
//     </div>
//   );
// }


// "use client";

// import { useState } from "react";

// export default function Register({ fields = [] }) {
//   const [formData, setFormData] = useState({});

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     await fetch("/api/auth/register", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(formData),
//     });

//     console.log("Submitted:", formData);
//   };

//   return (
//     <form onSubmit={handleSubmit} className="space-y-4">
//       {Array.isArray(fields) &&
//         fields.map((field, i) => (
//           <div key={i}>
//             <label>{field.label}</label>

//             <input
//               type={field.type}
//               name={field.name}
//               placeholder={field.label}
//               onChange={handleChange}
//               className="border p-2 w-full"
//             />
//           </div>
//         ))}

//       <button className="bg-blue-500 text-white px-4 py-2">
//         Register
//       </button>
//     </form>
//   );
// }