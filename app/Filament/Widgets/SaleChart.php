<?php

namespace App\Filament\Widgets;

use App\Models\Order;
use Filament\Widgets\ChartWidget;

class SaleChart extends ChartWidget
{
    protected static ?string $heading = 'Sales Overview';
    protected static ?int $sort = 2;

    protected static bool $isLazy = false;

    protected function getData(): array
    {
        $salesData = Order::getMonthlySales();

        return [
            'datasets' => [
                [
                    'label' => 'Sales',
                    'data' => $salesData['data'],
                    'borderColor' => '#db141a',
                    'backgroundColor' => 'rgba(219, 20, 26, 0.16)',
                    'tension' => 0.35,
                    'fill' => true,
                ],
            ],
            'labels' => $salesData['labels'],
  
        ];
    }

    protected function getType(): string
    {
        return 'line';
    }
}
