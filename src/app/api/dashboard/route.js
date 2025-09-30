import clientPromise from "../../../../lib/mongodb";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("mut"); // change to your DB name
    const collection = db.collection("superstore");

    // 1. Total Sales
    const totalSaleAgg = await collection
      .aggregate([{ $group: { _id: null, total: { $sum: "$Sales" } } }])
      .toArray();
    const totalSale = totalSaleAgg[0]?.total || 0;

    // 2. Sales by Region
    const salesByCity = await collection
      .aggregate([
        { $group: { _id: "$Region", total: { $sum: "$Sales" } } },
        { $sort: { total: -1 } },
      ])
      .toArray();

    // 3. Sales by Product ID
    const salesByProduct = await collection
      .aggregate([
        { $group: { _id: "$Sub-Category", total: { $sum: "$Sales" } } },
        { $sort: { total: -1 } },
      ])
      .toArray();

    // 4. Countries with least sales (10 lowest)
    const countriesSortedBySale = await collection
      .aggregate([
        { $group: { _id: "$Country/Region", total: { $sum: "$Sales" } } },
        { $sort: { total: 1 } }, // น้อยไปมาก
        { $limit: 10 },
      ])
      .toArray();

    // 5. Top 5 Japan cities by sales
    const japanCities = await collection
      .aggregate([
        { $match: { "Country/Region": "Japan" } }, // ใช้ Country/Region
        { $group: { _id: "$City", total: { $sum: "$Sales" } } },
        { $sort: { total: -1 } },
        { $limit: 5 },
      ])
      .toArray();

    return NextResponse.json({
      totalSale,
      salesByCity,
      salesByProduct,
      countriesSortedBySale,
      japanCities,
    });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
