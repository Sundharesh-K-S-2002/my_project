import { supabase } from "../../../lib/supabaseClient";

export async function POST(req) {
  try {
    const body = await req.json();
    const { email, plan_name } = body;

    console.log("Incoming:", body);

    // ✅ validation
    if (!email || !plan_name) {
      return Response.json(
        { error: "email and plan_name required" },
        { status: 400 }
      );
    }

    // 1️⃣ Get user
    const { data: user, error: userError } = await supabase
      .from("users")
      .select("id")
      .eq("email", email)
      .single();

    if (userError || !user) {
      console.error(userError);
      return Response.json({ error: "User not found" }, { status: 404 });
    }

    console.log("User:", user);

    // 2️⃣ Get plan
    const { data: plan, error: planError } = await supabase
      .from("plans")
      .select("id, duration_days")
      .eq("name", plan_name)
      .single();

    if (planError || !plan) {
      console.error(planError);
      return Response.json({ error: "Plan not found" }, { status: 404 });
    }

    console.log("Plan:", plan);

    // 3️⃣ Calculate dates
    const start_date = new Date();
    const end_date = new Date(
      Date.now() + plan.duration_days * 24 * 60 * 60 * 1000
    );

    // 4️⃣ Insert into company_plans
    const { data, error } = await supabase
      .from("company_plans")
      .insert([
        {
          user_id: user.id,
          plan_id: plan.id,
          status: "pending", // ⚠️ (later change after payment)
          start_date: null,  // ✅ optional (better)
          end_date: null,    // ✅ optional
        },
      ])
      .select();

    if (error) {
      console.error(error);
      return Response.json({ error: error.message }, { status: 500 });
    }

    return Response.json({
      message: "Plan selected successfully",
      data,
    });

  } catch (err) {
    console.error(err);
    return Response.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}