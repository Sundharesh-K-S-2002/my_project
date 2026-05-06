import { supabase } from "../../../lib/supabaseClient";

export async function POST(req) {
  try {
    const body = await req.json();
    console.log("Plans: ", body);

    const { name } = body;

    let planData = {};

    if (name === "starter") {
      planData = {
        name,
        price: 499,
        max_users: 5,
        storage_gb: 1,
        projects: 1,
        duration_days: 30, // ✅ added
      };
    } else if (name === "pro") {
      planData = {
        name,
        price: 1499,
        max_users: 10,
        storage_gb: 10,
        projects: 1,
        duration_days: 30, // ✅ added
      };
    } else if (name === "premium") {
      planData = {
        name,
        price: 4999,
        max_users: 999999,
        storage_gb: 100,
        projects: 5,
        duration_days: 30, // ✅ added
      };
    }

    console.log("Plan Data:", planData);

    const { data, error } = await supabase
      .from("plans")
      .insert([planData])
      .select();

    if (error) {
      console.error(error);
      return Response.json({ error }, { status: 500 });
    }

    return Response.json({
      message: "Plan created successfully",
      data,
    });

  } catch (err) {
    console.error(err);
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}