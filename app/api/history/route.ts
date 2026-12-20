import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const from = searchParams.get("from") || "USD";
  const to = searchParams.get("to") || "LKR";
  const days = Number(searchParams.get("days") || 30);

  if (
    !/^[A-Z]{3}$/.test(from) ||
    !/^[A-Z]{3}$/.test(to) ||
    ![7, 30, 90, 365, 1825].includes(days)
  ) {
    return NextResponse.json(
      { error: "Invalid parameters" },
      { status: 400 }
    );
  }

  const end = new Date();
  const start = new Date();

  start.setUTCDate(start.getUTCDate() - days);

  const startDate = start.toISOString().split("T")[0];
  const endDate = end.toISOString().split("T")[0];

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_FRANKFURTER_API_URL}/rates?base=${from}&quotes=${to}&from=${startDate}&to=${endDate}`,
      { next: { revalidate: 3600 } }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch rates");
    }

    const data = await response.json();

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { error: "Unable to fetch exchange rates" },
      { status: 500 }
    );
  }
}