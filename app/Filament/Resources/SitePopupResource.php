<?php

namespace App\Filament\Resources;

use App\Filament\Resources\SitePopupResource\Pages;
use App\Models\SitePopup;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class SitePopupResource extends Resource
{
    protected static ?string $model = SitePopup::class;

    protected static ?string $navigationIcon = 'heroicon-o-megaphone';

    protected static ?string $navigationGroup = 'Site';

    protected static ?string $navigationLabel = 'Popup notifications';

    protected static ?string $modelLabel = 'popup notification';

    protected static ?string $pluralModelLabel = 'popup notifications';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Section::make('Content')
                    ->schema([
                        Forms\Components\TextInput::make('title')
                            ->required()
                            ->maxLength(120)
                            ->helperText('Shown in admin and used as the popup heading when there is no full-bleed image, or under the image for text notices.'),
                        Forms\Components\Textarea::make('body')
                            ->rows(4)
                            ->maxLength(1000)
                            ->helperText('Optional. Leave blank for image-only notices such as the Christmas flyer.'),
                        Forms\Components\FileUpload::make('image')
                            ->label('Popup image')
                            ->image()
                            ->directory('popups')
                            ->imagePreviewHeight('220')
                            ->helperText('Upload a new flyer here to replace the current notice image.'),
                        Forms\Components\TextInput::make('image_alt')
                            ->label('Image alt text')
                            ->maxLength(160),
                        Forms\Components\TextInput::make('link_url')
                            ->label('Button link')
                            ->maxLength(255)
                            ->helperText('Optional. Use /menu for an internal page, or a full https:// URL.'),
                        Forms\Components\TextInput::make('link_text')
                            ->label('Button label')
                            ->maxLength(40)
                            ->placeholder('Order online'),
                    ])
                    ->columns(2),
                Forms\Components\Section::make('When to show')
                    ->schema([
                        Forms\Components\Toggle::make('is_active')
                            ->label('Active')
                            ->default(true)
                            ->helperText('Turn off to hide this popup without deleting it.'),
                        Forms\Components\DateTimePicker::make('starts_at')
                            ->label('Starts at')
                            ->seconds(false),
                        Forms\Components\DateTimePicker::make('ends_at')
                            ->label('Ends at')
                            ->seconds(false),
                        Forms\Components\TextInput::make('delay_seconds')
                            ->label('Delay (seconds)')
                            ->numeric()
                            ->minValue(0)
                            ->maxValue(30)
                            ->default(2)
                            ->required(),
                        Forms\Components\Select::make('display_scope')
                            ->label('Show on')
                            ->options([
                                'site' => 'Every public page',
                                'home' => 'Homepage only',
                            ])
                            ->default('site')
                            ->required(),
                        Forms\Components\Select::make('popup_mode')
                            ->label('Frequency')
                            ->options([
                                'every_visit' => 'Every visit until closed',
                                'once' => 'Once per visitor',
                            ])
                            ->default('every_visit')
                            ->required(),
                        Forms\Components\TextInput::make('sort_order')
                            ->label('Sort order')
                            ->numeric()
                            ->default(0)
                            ->helperText('Lower numbers appear first when more than one popup is active.'),
                    ])
                    ->columns(2),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->defaultSort('sort_order')
            ->columns([
                Tables\Columns\ImageColumn::make('image')
                    ->label('Image')
                    ->getStateUsing(fn (SitePopup $record) => $record->imageUrl())
                    ->height(56),
                Tables\Columns\TextColumn::make('title')
                    ->searchable()
                    ->sortable(),
                Tables\Columns\IconColumn::make('is_active')
                    ->label('Active')
                    ->boolean(),
                Tables\Columns\TextColumn::make('display_scope')
                    ->label('Pages')
                    ->formatStateUsing(fn (string $state) => $state === 'home' ? 'Homepage' : 'Whole site'),
                Tables\Columns\TextColumn::make('popup_mode')
                    ->label('Frequency')
                    ->formatStateUsing(fn (string $state) => $state === 'once' ? 'Once' : 'Every visit'),
                Tables\Columns\TextColumn::make('starts_at')
                    ->dateTime('d M Y H:i')
                    ->placeholder('Now'),
                Tables\Columns\TextColumn::make('ends_at')
                    ->dateTime('d M Y H:i')
                    ->placeholder('No end'),
                Tables\Columns\TextColumn::make('sort_order')
                    ->label('Order')
                    ->sortable(),
            ])
            ->filters([
                Tables\Filters\TernaryFilter::make('is_active')->label('Active'),
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListSitePopups::route('/'),
            'create' => Pages\CreateSitePopup::route('/create'),
            'edit' => Pages\EditSitePopup::route('/{record}/edit'),
        ];
    }
}
