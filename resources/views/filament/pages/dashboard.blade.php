<x-filament-panels::page class="fi-dashboard-page suya-dashboard-page">
    <section class="suya-hero" data-suya-reveal>
        <div class="suya-hero-copy">
            <p class="suya-eyebrow">Strictly charcoal · Manchester</p>
            <h2>{{ $this->getGreeting() }}, <em>{{ $this->getAdminName() }}.</em></h2>
            <p class="suya-hero-lead">The pass is live. Track sales, clear pending tickets, and keep the menu moving.</p>
            <div class="suya-hero-meta">
                <span>{{ $this->getTodayLabel() }}</span>
                <span>{{ $this->getPendingCount() }} pending {{ \Illuminate\Support\Str::plural('order', $this->getPendingCount()) }}</span>
                <span>Today £{{ number_format($this->getTodaySales(), 2) }}</span>
            </div>
            <a class="suya-hero-cta" href="{{ \App\Filament\Resources\OrderResource::getUrl() }}">Open the pass <span>↗</span></a>
        </div>
        <div class="suya-hero-food" aria-hidden="true">
            <div class="suya-sunburst"></div>
            <div class="suya-food-frame">
                <img src="{{ asset('assets/republick-platter.jpg') }}" alt="">
            </div>
            <span class="suya-food-sticker suya-sticker-hot">HOT<br>SERVICE</span>
            <span class="suya-food-sticker suya-sticker-yaji">YAJI<br>INSIDE</span>
        </div>
    </section>

    <div class="suya-ticker" aria-hidden="true" data-suya-reveal>
        <div>CHARCOAL ONLY <span>✹</span> FRESH DAILY <span>✹</span> PROPER NAIJA FLAVOUR <span>✹</span> PACKED TO GO <span>✹</span> CHARCOAL ONLY <span>✹</span> FRESH DAILY <span>✹</span> PROPER NAIJA FLAVOUR <span>✹</span> PACKED TO GO <span>✹</span></div>
    </div>

    <nav class="suya-quick-links" aria-label="Dashboard shortcuts">
        @foreach ($this->getQuickLinks() as $link)
            <a href="{{ $link['url'] }}" class="suya-quick-link" data-suya-reveal>
                <span>{{ $link['hint'] }}</span>
                <strong>{{ $link['label'] }}</strong>
                <b>↗</b>
            </a>
        @endforeach
    </nav>

    @if (method_exists($this, 'filtersForm'))
        {{ $this->filtersForm }}
    @endif

    <x-filament-widgets::widgets
        :columns="$this->getColumns()"
        :data="
            [
                ...(property_exists($this, 'filters') ? ['filters' => $this->filters] : []),
                ...$this->getWidgetData(),
            ]
        "
        :widgets="$this->getVisibleWidgets()"
    />

    <section class="suya-recent" data-suya-reveal>
        <div class="suya-recent-head">
            <div>
                <p class="suya-eyebrow dark">Live tickets</p>
                <h3>Recent <em>orders.</em></h3>
            </div>
            <a href="{{ \App\Filament\Resources\OrderResource::getUrl() }}">View all ↗</a>
        </div>

        <div class="suya-recent-list">
            @forelse ($this->getRecentOrders() as $order)
                <a href="{{ \App\Filament\Resources\OrderResource::getUrl('view', ['record' => $order]) }}" class="suya-order-row">
                    <div>
                        <strong>{{ $order->name }}</strong>
                        <span>{{ $order->external_order_id }}</span>
                    </div>
                    <em class="suya-status suya-status-{{ $order->status }}">{{ $order->status }}</em>
                    <b>£{{ number_format((float) $order->total, 2) }}</b>
                    <time>{{ optional($order->created_at)->diffForHumans() }}</time>
                </a>
            @empty
                <p class="suya-empty">No orders yet. New tickets will land here as soon as guests check out.</p>
            @endforelse
        </div>
    </section>
</x-filament-panels::page>
