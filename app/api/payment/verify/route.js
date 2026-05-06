import crypto from "crypto";
import { supabase } from "../../../lib/supabaseClient";

export async function POST(req) {
  try {
    const body = await req.json();
    console.log("Payment Verify:", body);
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = body;

    // 1️⃣ Verify signature
    const generated_signature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(razorpay_order_id + "|" + razorpay_payment_id)
      .digest("hex");

    if (generated_signature !== razorpay_signature) {
      return Response.json(
        { error: "Invalid signature" },
        { status: 400 }
      );
    }

    // 2️⃣ Update payment table
    const { data: payment } = await supabase
      .from("payments")
      .update({
        razorpay_payment_id,
        razorpay_signature,
        status: "success",
        updated_at: new Date(),
      })
      .eq("razorpay_order_id", razorpay_order_id)
      .select();

    // 3️⃣ Activate plan (IMPORTANT 🔥)
    if (payment && payment.length > 0) {
      const company_plan_id = payment[0].company_plan_id;

      await supabase
        .from("company_plans")
        .update({
          status: "active",
          start_date: new Date(),
        })
        .eq("id", company_plan_id);
    }

    return Response.json({
      message: "Payment verified & plan activated",
    });

  } catch (err) {
    console.error(err);
    return Response.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}