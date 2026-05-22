import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Package } from "lucide-react";

import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/stock-control")({
  component: StockControlPage,
});

type FinalRow = {
  id: number;
  market_name: string;
  stock_value: number;
  fso: string;
};

function StockControlPage() {
  const [allRows, setAllRows] = useState<FinalRow[]>([]);
  const [selectedFso, setSelectedFso] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      setLoading(true);

      // FETCH STOCK CONTROL DATA
      const {
        data: stockData,
        error: stockError,
      } = await supabase
        .from("stock_control")
        .select("*");

      // FETCH DS MASTER DATA
      const {
        data: dsData,
        error: dsError,
      } = await supabase
        .from("ds_master")
        .select("*");

      if (stockError) {
        console.log(
          "STOCK ERROR:",
          stockError
        );
        return;
      }

      if (dsError) {
        console.log(
          "DS ERROR:",
          dsError
        );
        return;
      }

      // MATCH MARKET NAME -> FSO
      const mergedRows: FinalRow[] =
        (stockData || []).map(
          (stock: any) => {
            const stockMarket = String(
              stock.market_name || ""
            )
              .trim()
              .toUpperCase();

            const matchedDs = (
              dsData || []
            ).find((ds: any) => {
              const dsMarket = String(
                ds["WD Market Name"] || ""
              )
                .trim()
                .toUpperCase();

              return (
                dsMarket === stockMarket
              );
            });

            return {
              id: stock.id,
              market_name:
                stock.market_name || "",
              stock_value: Number(
                stock.stock_value || 0
              ),
              fso:
                matchedDs?.FSO ||
                "Unknown",
            };
          }
        );

      setAllRows(mergedRows);

      // UNIQUE FSO LIST
      const uniqueFsos = [
        ...new Set(
          mergedRows
            .map((r) => r.fso)
            .filter(
              (fso) =>
                fso &&
                fso !== "Unknown"
            )
        ),
      ].sort();

      // DEFAULT FSO
      if (uniqueFsos.length > 0) {
        setSelectedFso(uniqueFsos[0]);
      }
    } catch (err) {
      console.log(
        "PAGE ERROR:",
        err
      );
    } finally {
      setLoading(false);
    }
  }

  // FSO DROPDOWN
  const fsoList = useMemo(() => {
    return [
      ...new Set(
        allRows
          .map((r) => r.fso)
          .filter(
            (fso) =>
              fso &&
              fso !== "Unknown"
          )
      ),
    ].sort();
  }, [allRows]);

  // FILTERED ROWS
  const rows = useMemo(() => {
    return allRows.filter(
      (r) => r.fso === selectedFso
    );
  }, [allRows, selectedFso]);

  // TOTAL STOCK
  const total = useMemo(() => {
    return rows.reduce(
      (sum, row) =>
        sum + Number(row.stock_value),
      0
    );
  }, [rows]);

  if (loading) {
    return (
      <div className="p-6 text-center text-muted-foreground">
        Loading stock data...
      </div>
    );
  }

  return (
    <div className="space-y-4 px-4 pt-4">
      {/* HEADER */}
      <header>
        <h1 className="text-2xl font-black text-foreground">
          📦 Stock Control
        </h1>

        <p className="text-xs text-muted-foreground">
          Available stock value per market
        </p>
      </header>

      {/* FSO DROPDOWN */}
      <div className="rounded-2xl border border-border bg-card p-3 shadow-card">
        <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Select FSO
        </label>

        <select
          value={selectedFso}
          onChange={(e) =>
            setSelectedFso(
              e.target.value
            )
          }
          className="w-full rounded-xl border border-border bg-background px-3 py-3 text-sm outline-none"
        >
          {fsoList.map((fso) => (
            <option
              key={fso}
              value={fso}
            >
              {fso}
            </option>
          ))}
        </select>
      </div>

      {/* TOTAL CARD */}
      <div className="rounded-2xl bg-black p-4 text-white shadow-xl">
        <div className="text-sm opacity-80">
          Total Stock
        </div>

        <div className="mt-1 text-4xl font-black">
          ₹{total.toFixed(2)}L
        </div>

        <div className="mt-1 text-xs opacity-70">
          {rows.length} markets
        </div>
      </div>

      {/* MARKET CARDS */}
      <div className="space-y-2">
        {rows.map((row) => (
          <div
            key={row.id}
            className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3 shadow-card"
          >
            {/* ICON */}
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
              <Package className="h-5 w-5" />
            </div>

            {/* MARKET INFO */}
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-bold text-foreground">
                {row.market_name}
              </div>

              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                Market
              </div>
            </div>

            {/* STOCK VALUE */}
            <div className="text-base font-black text-primary">
              ₹
              {Number(
                row.stock_value
              ).toFixed(2)}
              L
            </div>
          </div>
        ))}

        {/* EMPTY */}
        {rows.length === 0 && (
          <div className="rounded-2xl border border-dashed border-border bg-muted/40 p-6 text-center text-xs text-muted-foreground">
            No stock data found
          </div>
        )}
      </div>
    </div>
  );
}