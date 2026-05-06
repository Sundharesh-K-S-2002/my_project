export async function POST(req) {
  try {
    const body = await req.json();
    console.log("Register data: ", body);

    // ✅ 🔥 HANDLE THIS FIRST
    if (body.type === "getFields") {
      return Response.json({
        fields: [
          { name: "email", type: "email", label: "Email" },
          { name: "name", type: "text", label: "Name" },
          { name: "password", type: "password", label: "Password" },
          { name: "confirm_password", type: "password", label: "Confirm Password" },
          { name: "company_name", type: "text", label: "Company Name" },
          { name: "company_domain", type: "text", label: "Company Domain" },
          { name: "region", label: "Region", type: "select", options: ["India", "China", "USA", "UK"] },
        ],
      });
    }

    // 🔽 NOW normal register logic
    const {
      email,
      name,
      password,
      confirm_password,
      company_name,
      company_domain,
      region,
    } = body;

    // 🔹 Validation
    if (!email || !name || !password || !confirm_password) {
      return Response.json(
        { error: "Required fields missing" },
        { status: 400 }
      );
    }

    if (!email.includes("@")) {
      return Response.json({ error: "Invalid email" }, { status: 400 });
    }

    const passwordError = validatePassword(password, confirm_password);
    if (passwordError) {
      return Response.json({ error: passwordError }, { status: 400 });
    }

    // 🔹 Check existing user
    const { data: existingUser } = await supabase
      .from("users")
      .select("email")
      .eq("email", email)
      .maybeSingle();

    if (existingUser) {
      return Response.json(
        { error: "User already exists" },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // 🔹 Insert
    const { error } = await supabase.from("users").insert([
      {
        email,
        name,
        password: hashedPassword,
        company_name,
        company_domain,
        region,
        otp,
        is_verified: false,
      },
    ]);

    if (error) {
      return Response.json(
        { error: error.message },
        { status: 500 }
      );
    }

    await sendOtpMail(email, otp);

    return Response.json({
      message: "Registered successfully. OTP sent to your email.",
    });

  } catch (err) {
    return Response.json(
      { error: err.message },
      { status: 500 }
    );
  }
}






// import { supabase } from "../../../lib/supabaseClient";
// import { sendOtpMail } from "../../../lib/mailer";
// import bcrypt from "bcrypt";


// // 🔐 Password validation
// function validatePassword(password, confirm_password) {
//   if (password !== confirm_password) return "Passwords do not match";
//   if (password.length < 6) return "Password must be at least 6 characters";
//   return null;
// }

// export async function POST(req) {
//   try {
//     const body = await req.json();
//     console.log("Register data: ", body);


//     const {
//       email,
//       name,
//       password,
//       confirm_password,
//       company_name,
//       company_domain,
//       region,
//     } = body;

//     // 🔹 1. Validate required fields
//     if (!email || !name || !password || !confirm_password) {
//       return Response.json(
//         { error: "Required fields missing" },
//         { status: 400 }
//       );
//     }

//     // 🔹 2. Validate email
//     if (!email.includes("@")) {
//       return Response.json(
//         { error: "Invalid email" },
//         { status: 400 }
//       );
//     }

//     // 🔹 3. Validate password
//     const passwordError = validatePassword(password, confirm_password);
//     if (passwordError) {
//       return Response.json({ error: passwordError }, { status: 400 });
//     }

//     // 🔹 4. Check if user already exists
//     const { data: existingUser } = await supabase
//       .from("users")
//       .select("email")
//       .eq("email", email)
//       .maybeSingle();

//     if (existingUser) {
//       return Response.json(
//         { error: "User already exists" },
//         { status: 400 }
//       );
//     }

//     // 🔹 5. Hash password
//     const hashedPassword = await bcrypt.hash(password, 10);

//     // 🔹 6. Generate OTP
//     const otp = Math.floor(100000 + Math.random() * 900000).toString();

//     console.log("Generated OTP:", otp);

//     const insertData = {
//     email,
//     name,
//     password: hashedPassword,
//     company_name,
//     company_domain,
//     region,
//     otp,
//     is_verified: false,
//     };

//     console.log("Insert Data:", insertData);

//     // 🔹 7. Insert user into DB
//     const { error } = await supabase.from("users").insert([
//       {
//         email,
//         name,
//         password: hashedPassword,
//         company_name,
//         company_domain,
//         region,
//         otp,
//         is_verified: false,
//       },
//     ]);

//     if (error) {
//       return Response.json(
//         { error: error.message },
//         { status: 500 }
//       );
//     }

//     // 🔹 8. Send OTP to email
//     await sendOtpMail(email, otp);

//     // 🔹 9. Success response (NO OTP exposed)
//     return Response.json({
//       message: "Registered successfully. OTP sent to your email.",
//     });

//   } catch (err) {
//     return Response.json(
//       { error: err.message },
//       { status: 500 }
//     );
//   }
// }

// // // Password validation
// // function validatePassword(password, confirm_password) {
// //   if (password !== confirm_password) return "Passwords do not match";
// //   if (password.length < 6) return "Password must be at least 6 characters";
// //   return null;
// // }

// // export async function POST(req) {
// //   try {
// //     const body = await req.json();

// //     const {
// //       email,
// //       name,
// //       password,
// //       confirm_password,
// //       company_name,
// //       company_domain,
// //       region,
// //     } = body;

// //     // 🔹 Validate required fields
// //     if (!email || !name || !password || !confirm_password) {
// //       return Response.json(
// //         { error: "Required fields missing" },
// //         { status: 400 }
// //       );
// //     }

// //     // 🔹 Basic email validation
// //     if (!email.includes("@")) {
// //       return Response.json(
// //         { error: "Invalid email" },
// //         { status: 400 }
// //       );
// //     }

// //     // 🔹 Validate password
// //     const passwordError = validatePassword(password, confirm_password);
// //     if (passwordError) {
// //       return Response.json({ error: passwordError }, { status: 400 });
// //     }

// //     // 🔹 Check if user already exists
// //     const { data: existingUser } = await supabase
// //       .from("users")
// //       .select("email")
// //       .eq("email", email)
// //       .maybeSingle();

// //     if (existingUser) {
// //       return Response.json(
// //         { error: "User already exists" },
// //         { status: 400 }
// //       );
// //     }

// //     // 🔹 Hash password
// //     const hashedPassword = await bcrypt.hash(password, 10);

// //     // 🔹 Generate OTP
// //     const otp = Math.floor(100000 + Math.random() * 900000).toString();

// //     // 🔹 Insert user into DB
// //     const { error } = await supabase.from("users").insert([
// //       {
// //         email,
// //         name,
// //         password: hashedPassword,
// //         company_name,
// //         company_domain,
// //         region,
// //         otp,
// //         is_verified: false,
// //       },
// //     ]);

// //     if (error) {
// //       return Response.json(
// //         { error: error.message },
// //         { status: 500 }
// //       );
// //     }

// //     // ⚠️ For testing only (remove in production)
// //     return Response.json({
// //       message: "Registered successfully. OTP sent to email.",
// //       otp,
// //     });

// //   } catch (err) {
// //     return Response.json(
// //       { error: err.message },
// //       { status: 500 }
// //     );
// //   }
// // }