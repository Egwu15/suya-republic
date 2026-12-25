<?php

namespace App\Filament\Resources\SitePopupResource\Pages;

use App\Filament\Resources\SitePopupResource;
use Filament\Actions;
use Filament\Resources\Pages\ListRecords;

class ListSitePopups extends ListRecords
{
    protected static string $resource = SitePopupResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Actions\CreateAction::make(),
        ];
    }
}
