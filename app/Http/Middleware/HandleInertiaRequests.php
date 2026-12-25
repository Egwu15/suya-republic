<?php

namespace App\Http\Middleware;

use App\Models\SitePopup;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'auth' => [
                'user' => $request->user(),
            ],
            'sitePopups' => function () {
                if (! Schema::hasTable('site_popups')) {
                    return [];
                }

                return SitePopup::activeNow()
                    ->get()
                    ->map(fn (SitePopup $popup) => $popup->toPublicArray())
                    ->values()
                    ->all();
            },
        ];
    }
}
