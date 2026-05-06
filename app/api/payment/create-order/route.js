import { razorpay } from "../../../lib/razorpay";
import { supabase } from "../../../lib/supabaseClient";

export async function POST(req) {
  try {
    const body = await req.json();
    const { user_id, company_plan_id, amount } = body;
    console.log("Create Order: ", body);

    if (!user_id || !company_plan_id || !amount) {
      return Response.json(
        { error: "Missing fields" },
        { status: 400 }
      );
    }

    // 1️⃣ Create Razorpay order
    const order = await razorpay.orders.create({
      amount: amount * 100, // paise
      currency: "INR",
      receipt: `rcpt_${Date.now()}`,
    });

    // 2️⃣ Save in DB
    const { data, error } = await supabase
      .from("payments")
      .insert([
        {
          user_id,
          company_plan_id,
          razorpay_order_id: order.id,
          amount,
          status: "created",
        },
      ])
      .select();

    if (error) {
      return Response.json({ error }, { status: 500 });
    }

    return Response.json({
      message: "Order created",
      order,
      payment: data,
    });

  } catch (err) {
    console.error(err);
    return Response.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}