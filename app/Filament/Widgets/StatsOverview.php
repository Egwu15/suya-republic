<?php

namespace App\Filament\Widgets;

use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Filament\Widgets\StatsOverviewWidget as BaseWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;

class StatsOverview extends BaseWidget
{
    protected static ?int $sort = 1;

    protected static bool $isLazy = false;

    protected function getStats(): array
    {
        $pending = Order::query()->where('status', 'pending')->count();

        return [
            Stat::make('Total Sales', '€' . number_format((float) Order::sum('total'), 2))
                ->description('All recorded tickets')
                ->descriptionIcon('heroicon-m-arrow-trending-up')
                ->color('success'),
            Stat::make('Pending Orders', (string) $pending)
                ->description($pending === 1 ? 'Needs the pass now' : 'Waiting in the queue')
                ->descriptionIcon('heroicon-m-fire')
                ->color($pending > 0 ? 'warning' : 'success'),
            Stat::make('Guests', (string) User::count())
                ->description('Registered accounts')
                ->descriptionIcon('heroicon-m-user-group')
                ->color('info'),
            Stat::make('Menu Items', (string) Product::count())
                ->description('Live on the board')
                ->descriptionIcon('heroicon-m-cube')
                ->color('danger'),
        ];
    }
}
