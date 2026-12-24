<?php

namespace App\Filament\Pages;

use App\Filament\Resources\ContactResource;
use App\Filament\Resources\OrderResource;
use App\Filament\Resources\ProductsResource;
use App\Models\Order;
use Filament\Pages\Dashboard as BaseDashboard;

class Dashboard extends BaseDashboard
{
    protected static ?string $navigationIcon = 'heroicon-o-home';

    protected static string $view = 'filament.pages.dashboard';

    protected static ?string $title = 'Dashboard';

    public function getGreeting(): string
    {
        $hour = (int) now()->format('G');

        if ($hour < 12) {
            return 'Good morning';
        }

        if ($hour < 17) {
            return 'Good afternoon';
        }

        return 'Good evening';
    }

    public function getAdminName(): string
    {
        return auth()->user()?->first_name ?: 'Chef';
    }

    public function getTodayLabel(): string
    {
        return now()->format('l, j F Y');
    }

    public function getPendingCount(): int
    {
        return Order::query()->where('status', 'pending')->count();
    }

    public function getTodaySales(): float
    {
        return (float) Order::query()->whereDate('created_at', today())->sum('total');
    }

    public function getRecentOrders()
    {
        return Order::query()->latest()->limit(6)->get();
    }

    public function getQuickLinks(): array
    {
        return [
            [
                'label' => 'Orders',
                'hint' => 'Kitchen queue',
                'url' => OrderResource::getUrl(),
            ],
            [
                'label' => 'Products',
                'hint' => 'Menu board',
                'url' => ProductsResource::getUrl(),
            ],
            [
                'label' => 'Messages',
                'hint' => 'Guest notes',
                'url' => ContactResource::getUrl(),
            ],
        ];
    }
}
