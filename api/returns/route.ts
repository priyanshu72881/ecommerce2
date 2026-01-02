import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { ReturnOrder } from "@/models/orderReturns";
import mongoose from "mongoose";

/* =========================
   POST – Create Return Order
========================= */
export async function POST(req: Request) {
  try {
    await connectDB();

    const body = await req.json();
    const { tenantId, orderId, userId, reason, items } = body;

    // Basic validation
    if (!tenantId || !orderId || !userId || !reason || !items?.length) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    const returnOrder = await ReturnOrder.create({
      tenantId,
      orderId,
      userId,
      reason,
      items,
    });

    return NextResponse.json(
      { success: true, returnOrder },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST ReturnOrder Error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to create return order" },
      { status: 500 }
    );
  }
}

/* =========================
   GET – List Return Orders
========================= */
export async function GET(req: Request) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const tenantId = searchParams.get("tenantId");

    const query: any = {};
    if (tenantId) {
      query.tenantId = new mongoose.Types.ObjectId(tenantId);
    }

    const returnOrders = await ReturnOrder.find(query)
      .sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      returnOrders,
    });
  } catch (error) {
    console.error("GET ReturnOrder Error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch return orders" },
      { status: 500 }
    );
  }
}

/* =========================
   PATCH – Update Return Status
========================= */
export async function PATCH(req: Request) {
  try {
    await connectDB();

    const { id, status } = await req.json();

    if (!id || !status) {
      return NextResponse.json(
        { success: false, message: "id and status are required" },
        { status: 400 }
      );
    }

    const allowedStatus = ["requested", "approved", "rejected", "completed"];
    if (!allowedStatus.includes(status)) {
      return NextResponse.json(
        { success: false, message: "Invalid status value" },
        { status: 400 }
      );
    }

    const returnOrder = await ReturnOrder.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!returnOrder) {
      return NextResponse.json(
        { success: false, message: "Return order not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      returnOrder,
    });
  } catch (error) {
    console.error("PATCH ReturnOrder Error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to update return order" },
      { status: 500 }
    );
  }
}
