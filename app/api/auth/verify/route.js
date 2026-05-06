import { supabase } from "../../../lib/supabaseClient";



export async function POST(req) {
  try {
    const body = await req.json();

    const { email, otp } = body;

    // 🔹 1. Validate input
    if (!email || !otp) {
      return Response.json(
        { error: "Email and OTP are required" },
        { status: 400 }
      );
    }

    // 🔹 2. Get user from DB
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("email", email)
      .maybeSingle();

    if (error || !data) {
      return Response.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    // 🔹 3. Check if already verified
    if (data.is_verified) {
      return Response.json(
        { message: "User already verified" },
        { status: 200 }
      );
    }

    // 🔹 4. Check OTP
    if (data.otp !== otp) {
      return Response.json(
        { error: "Invalid OTP" },
        { status: 400 }
      );
    }

    // 🔹 5. Update user → mark verified
    const { error: updateError } = await supabase
      .from("users")
      .update({
        is_verified: true,
        otp: null,
      })
      .eq("email", email);

    if (updateError) {
      return Response.json(
        { error: updateError.message },
        { status: 500 }
      );
    }

    // 🔹 6. Success response
    return Response.json({
      message: "Email verified successfully",
    });

  } catch (err) {
    return Response.json(
      { error: err.message },
      { status: 500 }
    );
  }
}

// export async function POST(req) {
//   try {
//     const body = await req.json();

//     const { email, otp } = body;

//     // 🔹 Validate input
//     if (!email || !otp) {
//       return Response.json(
//         { error: "Email and OTP required" },
//         { status: 400 }
//       );
//     }

//     // 🔹 Get user
//     const { data, error } = await supabase
//       .from("users")
//       .select("*")
//       .eq("email", email)
//       .maybeSingle();

//     if (error || !data) {
//       return Response.json(
//         { error: "User not found" },
//         { status: 404 }
//       );
//     }

//     // 🔹 Check OTP
//     if (data.otp !== otp) {
//       return Response.json(
//         { error: "Invalid OTP" },
//         { status: 400 }
//       );
//     }

//     // 🔹 Update user as verified
//     const { error: updateError } = await supabase
//       .from("users")
//       .update({
//         is_verified: true,
//         otp: null,
//       })
//       .eq("email", email);

//     if (updateError) {
//       return Response.json(
//         { error: updateError.message },
//         { status: 500 }
//       );
//     }

//     return Response.json({
//       message: "Email verified successfully",
//     });

//   } catch (err) {
//     return Response.json(
//       { error: err.message },
//       { status: 500 }
//     );
//   }
// }