'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { COSTCO_ITEMS, type CostcoItem } from '@/lib/trip-data';
import { ShoppingBag, Snowflake, Package, Wheat } from 'lucide-react';

const CATEGORY_CONFIG: Record<string, { label: string; icon: React.ReactNode; color: string; bgColor: string; borderColor: string }> = {
  frozen: {
    label: 'Frozen',
    icon: <Snowflake className="w-4 h-4" />,
    color: 'text-blue-700',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
  },
  canned: {
    label: 'Canned & Jarred',
    icon: <Package className="w-4 h-4" />,
    color: 'text-orange-700',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200',
  },
  dry: {
    label: 'Dry Goods',
    icon: <Wheat className="w-4 h-4" />,
    color: 'text-amber-700',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200',
  },
};

export default function CostcoSection() {
  const [activeCategory, setActiveCategory] = useState('frozen');

  const categories = ['frozen', 'canned', 'dry'];
  const filteredItems = COSTCO_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="costco" className="bg-amber-50/50 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            <ShoppingBag className="w-4 h-4" />
            Camp Breakfast Planning
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-emerald-900 mb-2">
            Costco Breakfast Essentials
          </h2>
          <p className="text-stone-600 max-w-xl mx-auto">
            Stock up at Costco before departure! Frozen items pack in cooler with dry ice. 
            Perfect for 3 nights of camping at Canyon Campground.
          </p>
        </div>

        {/* Pro tip */}
        <div className="max-w-3xl mx-auto mb-8 bg-emerald-900/5 border border-emerald-900/10 rounded-xl p-4 text-center">
          <p className="text-sm text-emerald-800">
            💡 <strong>Pro Tip:</strong> Pick up dry ice at Costco for the frozen items cooler. 
            It lasts 2-3 days and keeps everything frozen solid for the drive to Yellowstone!
          </p>
        </div>

        {/* Category Tabs */}
        <Tabs value={activeCategory} onValueChange={setActiveCategory}>
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-8">
            {categories.map(cat => {
              const config = CATEGORY_CONFIG[cat];
              return (
                <TabsTrigger key={cat} value={cat} className="flex items-center gap-1.5 text-xs sm:text-sm">
                  {config.icon}
                  {config.label}
                </TabsTrigger>
              );
            })}
          </TabsList>

          {categories.map(cat => {
            const config = CATEGORY_CONFIG[cat];
            const items = COSTCO_ITEMS.filter(item => item.category === cat);
            return (
              <TabsContent key={cat} value={cat}>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                  {items.map((item, i) => (
                    <CostcoItemCard key={i} item={item} config={config} />
                  ))}
                </div>
              </TabsContent>
            );
          })}
        </Tabs>

        {/* Summary stats */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm text-stone-600">
          <span className="flex items-center gap-1.5">
            <Snowflake className="w-4 h-4 text-blue-500" />
            {COSTCO_ITEMS.filter(i => i.category === 'frozen').length} Frozen Items
          </span>
          <span className="text-stone-300">|</span>
          <span className="flex items-center gap-1.5">
            <Package className="w-4 h-4 text-orange-500" />
            {COSTCO_ITEMS.filter(i => i.category === 'canned').length} Canned/Jarred
          </span>
          <span className="text-stone-300">|</span>
          <span className="flex items-center gap-1.5">
            <Wheat className="w-4 h-4 text-amber-500" />
            {COSTCO_ITEMS.filter(i => i.category === 'dry').length} Dry Goods
          </span>
        </div>
      </div>
    </section>
  );
}

function CostcoItemCard({ item, config }: { item: CostcoItem; config: typeof CATEGORY_CONFIG.frozen }) {
  return (
    <Card className={`border ${config.borderColor} hover:shadow-md transition-shadow`}>
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <span className="text-2xl flex-shrink-0">{item.icon}</span>
          <div className="min-w-0">
            <h4 className="font-semibold text-sm text-stone-900 leading-snug">{item.name}</h4>
            <p className="text-xs text-stone-500 mt-1">{item.description}</p>
            <Badge variant="outline" className={`mt-2 text-[10px] ${config.color} ${config.bgColor} ${config.borderColor}`}>
              {config.label}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
