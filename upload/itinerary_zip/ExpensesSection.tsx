/* ExpensesSection - budget breakdown with recharts pie chart */
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from "recharts";
import { DollarSign, TrendingDown, Info } from "lucide-react";

const expenseBreakdown = [
  { name: "Lodging", amount: 1100, color: "#3d7a5c", description: "3 nights camping ($30/night) + 5 hotel nights (~$200/night avg)" },
  { name: "Food & Dining", amount: 1200, color: "#c97a2e", description: "Mix of camp cooking, picnics, and restaurant meals (~$150/day)" },
  { name: "EV Charging", amount: 250, color: "#3b82f6", description: "~2,000 miles at avg $0.48/kWh commercial DCFC rate" },
  { name: "Park Entrance", amount: 70, color: "#8b5cf6", description: "$35/vehicle per park (7-day pass) — or $80 for Annual Pass" },
  { name: "Activities", amount: 150, color: "#ef4444", description: "Jenny Lake boat shuttle, firewood, incidentals" },
];

const totalCost = expenseBreakdown.reduce((sum, e) => sum + e.amount, 0);

const dailyBreakdown = [
  { day: "Day 1", driving: 80, food: 120, lodging: 200, charging: 40, activities: 0 },
  { day: "Day 2", driving: 0, food: 150, lodging: 30, charging: 80, activities: 0 },
  { day: "Day 3", driving: 0, food: 100, lodging: 30, charging: 0, activities: 20 },
  { day: "Day 4", driving: 0, food: 80, lodging: 30, charging: 0, activities: 10 },
  { day: "Day 5", driving: 0, food: 150, lodging: 200, charging: 20, activities: 30 },
  { day: "Day 6", driving: 0, food: 200, lodging: 200, charging: 0, activities: 80 },
  { day: "Day 7", driving: 0, food: 150, lodging: 200, charging: 50, activities: 10 },
  { day: "Day 8", driving: 0, food: 150, lodging: 200, charging: 40, activities: 0 },
  { day: "Day 9", driving: 0, food: 50, lodging: 0, charging: 20, activities: 0 },
];

const COLORS = {
  driving: "#3d7a5c",
  food: "#c97a2e",
  lodging: "#3b82f6",
  charging: "#f59e0b",
  activities: "#8b5cf6",
};

const savingsTips = [
  { tip: "America the Beautiful Annual Pass", saving: "$10 savings", detail: "At $80, the Annual Pass covers both parks vs $70 for individual passes. Worth it if you plan more park visits in the next year." },
  { tip: "Cook meals at camp", saving: "Save $50–80/day", detail: "Bring a camp stove and cooler. Cooking breakfast and lunch at camp significantly reduces food costs." },
  { tip: "Charge during off-peak hours", saving: "Save ~$30", detail: "Some charging networks offer lower rates at night. Plan hotel stays near charging stations." },
  { tip: "Pack snacks and water", saving: "Save $20–30/day", detail: "Park food is expensive. Bring a well-stocked cooler with snacks, sandwiches, and drinks for hikes." },
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white border border-border rounded-lg shadow-lg p-3 max-w-xs">
        <p className="font-black text-sm text-foreground mb-1" style={{ fontFamily: "Montserrat, sans-serif" }}>{data.name}</p>
        <p className="text-lg font-black text-primary" style={{ fontFamily: "Montserrat, sans-serif" }}>${data.amount.toLocaleString()}</p>
        <p className="text-xs text-muted-foreground mt-1">{data.description}</p>
      </div>
    );
  }
  return null;
};

export default function ExpensesSection() {
  return (
    <section id="expenses" className="py-20 bg-secondary/30">
      <div className="container">
        <div className="mb-10">
          <p className="section-label mb-2">Budget Planning</p>
          <h2 className="text-3xl md:text-4xl font-black text-foreground" style={{ fontFamily: "Montserrat, sans-serif" }}>
            Expense Estimate
          </h2>
          <p className="text-muted-foreground mt-2 max-w-2xl text-sm">
            A realistic budget breakdown for a family of four on a 9-day road trip, based on 2026 pricing data.
          </p>
        </div>

        {/* Total cost banner */}
        <div className="bg-primary text-primary-foreground rounded-2xl p-6 mb-8 flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="text-primary-foreground/70 text-sm" style={{ fontFamily: "Montserrat, sans-serif" }}>Estimated Total Trip Cost</p>
            <p className="text-5xl font-black mt-1" style={{ fontFamily: "Montserrat, sans-serif" }}>
              ${totalCost.toLocaleString()}
            </p>
            <p className="text-primary-foreground/70 text-sm mt-1">Family of 4 · 9 Days · ~2,000 miles</p>
          </div>
          <div className="text-right">
            <p className="text-primary-foreground/70 text-sm">Per Person</p>
            <p className="text-3xl font-black" style={{ fontFamily: "Montserrat, sans-serif" }}>
              ${Math.round(totalCost / 4).toLocaleString()}
            </p>
            <p className="text-primary-foreground/70 text-sm mt-1">Per Day (total)</p>
            <p className="text-2xl font-black" style={{ fontFamily: "Montserrat, sans-serif" }}>
              ${Math.round(totalCost / 9).toLocaleString()}
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Pie chart */}
          <div className="bg-card rounded-xl border border-border shadow-sm p-6">
            <h3 className="font-black text-base mb-4" style={{ fontFamily: "Montserrat, sans-serif" }}>Cost Breakdown</h3>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={expenseBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={3}
                  dataKey="amount"
                >
                  {expenseBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-2">
              {expenseBreakdown.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                    <span className="text-sm text-foreground/80">{item.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-black text-foreground" style={{ fontFamily: "Montserrat, sans-serif" }}>${item.amount.toLocaleString()}</span>
                    <span className="text-xs text-muted-foreground">({Math.round(item.amount / totalCost * 100)}%)</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Daily bar chart */}
          <div className="bg-card rounded-xl border border-border shadow-sm p-6">
            <h3 className="font-black text-base mb-4" style={{ fontFamily: "Montserrat, sans-serif" }}>Daily Spending</h3>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={dailyBreakdown} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" tick={{ fontSize: 10, fontFamily: "Montserrat, sans-serif" }} />
                <YAxis tick={{ fontSize: 10, fontFamily: "Montserrat, sans-serif" }} />
                <Tooltip
                  formatter={(value: number, name: string) => [`$${value}`, name.charAt(0).toUpperCase() + name.slice(1)]}
                  contentStyle={{ fontFamily: "Montserrat, sans-serif", fontSize: 12, borderRadius: 8 }}
                />
                <Bar dataKey="lodging" stackId="a" fill={COLORS.lodging} name="Lodging" />
                <Bar dataKey="food" stackId="a" fill={COLORS.food} name="Food" />
                <Bar dataKey="charging" stackId="a" fill={COLORS.charging} name="Charging" />
                <Bar dataKey="activities" stackId="a" fill={COLORS.activities} name="Activities" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Savings tips */}
        <div className="bg-card rounded-xl border border-border shadow-sm p-6">
          <h3 className="font-black text-base mb-4 flex items-center gap-2" style={{ fontFamily: "Montserrat, sans-serif" }}>
            <TrendingDown className="w-5 h-5 text-green-600" />
            Money-Saving Tips
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {savingsTips.map((tip, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
                  <DollarSign className="w-4 h-4 text-green-700" />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground" style={{ fontFamily: "Montserrat, sans-serif" }}>{tip.tip}</p>
                  <p className="text-xs text-green-700 font-semibold">{tip.saving}</p>
                  <p className="text-xs text-muted-foreground mt-1">{tip.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
