<?php

namespace App\Filament\Widgets;

use App\Models\OrderItem;
use Filament\Widgets\ChartWidget;
use Illuminate\Support\Facades\DB;

class ProductChart extends ChartWidget
{
    protected static ?string $heading = 'Top 3 Products';
    protected static ?int $sort = 2;

    protected static bool $isLazy = false;

    protected function getData(): array
    {
        $topProducts = OrderItem::query()
            ->select('products.name', DB::raw('SUM(order_items.quantity) as total_quantity'))
            ->join('products', 'order_items.product_id', '=', 'products.id')
            ->groupBy('products.name')
            ->orderByDesc('total_quantity')
            ->limit(3)
            ->get();

        return [
            'datasets' => [
                [
                    'label' => 'Quantity Sold',
                    'data' => $topProducts->pluck('total_quantity')->toArray(),
                    'backgroundColor' => [
                        '#db141a',
                        '#f15a24',
                        '#6e0606',
                    ],
                    'borderColor' => [
                        '#171313',
                        '#171313',
                        '#171313',
                    ],
                    'borderWidth' => 1,
                ],
            ],
            'labels' => $topProducts->pluck('name')->toArray(),
        ];
    }

    protected function getType(): string
    {
        return 'pie';
    }
}
