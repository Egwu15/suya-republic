<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class SitePopup extends Model
{
    protected $fillable = [
        'title',
        'body',
        'image',
        'image_alt',
        'link_url',
        'link_text',
        'is_active',
        'starts_at',
        'ends_at',
        'delay_seconds',
        'display_scope',
        'popup_mode',
        'sort_order',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'starts_at' => 'datetime',
        'ends_at' => 'datetime',
        'delay_seconds' => 'integer',
        'sort_order' => 'integer',
    ];

    public function scopeActiveNow(Builder $query): Builder
    {
        $now = now();

        return $query
            ->where('is_active', true)
            ->where(function (Builder $inner) use ($now) {
                $inner->whereNull('starts_at')->orWhere('starts_at', '<=', $now);
            })
            ->where(function (Builder $inner) use ($now) {
                $inner->whereNull('ends_at')->orWhere('ends_at', '>=', $now);
            })
            ->orderBy('sort_order')
            ->orderByDesc('id');
    }

    public function imageUrl(): ?string
    {
        $image = trim((string) $this->image);
        if ($image === '') {
            return null;
        }

        if (str_starts_with($image, '/') || str_starts_with($image, 'http')) {
            return $image;
        }

        return '/storage/'.$image;
    }

    public function toPublicArray(): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'body' => $this->body,
            'image' => $this->imageUrl(),
            'image_alt' => $this->image_alt ?: $this->title,
            'link_url' => $this->link_url,
            'link_text' => $this->link_text ?: 'Learn more',
            'delay_seconds' => $this->delay_seconds,
            'display_scope' => $this->display_scope,
            'popup_mode' => $this->popup_mode,
            'updated_at' => optional($this->updated_at)?->toIso8601String(),
        ];
    }
}
