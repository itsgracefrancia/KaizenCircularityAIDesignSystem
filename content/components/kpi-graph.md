---
lead: A card with a value, its change and a chart: bars or a line over time, a doughnut or stacked bar for parts of a whole, a gauge against capacity, a Sankey for a flow, a duration bar for the steps of a cycle.
---
# Examples

## Bar

Twelve two-hour columns. Columns below the target are orange.

```example Bar
<figure class="ds-kpi-card" style="margin:0" aria-label="Output, 1,248 units, up 4.2%. Bars every two hours against a target of 70."><div class="ds-kpi-card__head"><span class="ds-kpi-card__label">Output</span><span class="ds-kpi-card__row"><span class="ds-kpi-card__value">1,248<small>units</small></span><span class="ds-lozenge ds-lozenge--success ds-lozenge--no-led">+4.2%</span></span></div><div class="ds-kpi-legend"><span><i style="background:var(--chart-category-1)"></i>On target</span><span><i style="background:var(--chart-below-plan)"></i>Below target</span><span><i class="is-target"></i>Target</span></div><svg viewBox="0 0 358 188" width="358" height="188" class="ds-kpi-chart" aria-hidden="true"><text x="26" y="10" text-anchor="end" style="font:400 11px var(--font);fill:var(--text-secondary)">120</text><line x1="42" y1="0.0" x2="358" y2="0.0" style="stroke:var(--border-divider);stroke-width:1"/><text x="26" y="56.0" text-anchor="end" style="font:400 11px var(--font);fill:var(--text-secondary)">80</text><line x1="42" y1="52.0" x2="358" y2="52.0" style="stroke:var(--border-divider);stroke-width:1"/><text x="26" y="108.0" text-anchor="end" style="font:400 11px var(--font);fill:var(--text-secondary)">40</text><line x1="42" y1="104.0" x2="358" y2="104.0" style="stroke:var(--border-divider);stroke-width:1"/><text x="26" y="156" text-anchor="end" style="font:400 11px var(--font);fill:var(--text-secondary)">0</text><text x="55.17" y="184" text-anchor="middle" style="font:400 11px var(--font);fill:var(--text-secondary)">12AM</text><text x="134.17" y="184" text-anchor="middle" style="font:400 11px var(--font);fill:var(--text-secondary)">6AM</text><text x="213.17" y="184" text-anchor="middle" style="font:400 11px var(--font);fill:var(--text-secondary)">12PM</text><text x="292.17" y="184" text-anchor="middle" style="font:400 11px var(--font);fill:var(--text-secondary)">6PM</text><rect x="48.17" y="75.4" width="14" height="80.6" style="fill:var(--chart-below-plan)"/><rect x="74.5" y="58.5" width="14" height="97.5" style="fill:var(--chart-category-1)"/><rect x="100.83" y="50.7" width="14" height="105.3" style="fill:var(--chart-category-1)"/><rect x="127.17" y="54.6" width="14" height="101.4" style="fill:var(--chart-category-1)"/><rect x="153.5" y="70.2" width="14" height="85.8" style="fill:var(--chart-below-plan)"/><rect x="179.83" y="80.6" width="14" height="75.4" style="fill:var(--chart-below-plan)"/><rect x="206.17" y="62.4" width="14" height="93.6" style="fill:var(--chart-category-1)"/><rect x="232.5" y="41.6" width="14" height="114.4" style="fill:var(--chart-category-1)"/><rect x="258.83" y="36.4" width="14" height="119.6" style="fill:var(--chart-category-1)"/><rect x="285.17" y="45.5" width="14" height="110.5" style="fill:var(--chart-category-1)"/><rect x="311.5" y="53.3" width="14" height="102.7" style="fill:var(--chart-category-1)"/><rect x="337.83" y="48.1" width="14" height="107.9" style="fill:var(--chart-category-1)"/><line x1="42" y1="156" x2="358" y2="156" style="stroke:var(--border-default);stroke-width:1"/><line x1="42" y1="65.0" x2="358" y2="65.0" style="stroke:var(--chart-target);stroke-width:1.5;stroke-dasharray:4 3"/></svg></figure>
```

## Bar with a target and a limit

Twenty cycles against a target and a limit. Bars past the target are orange, past the limit red. A summary line takes the value's place.

```example Bar with a target and a limit
<figure class="ds-kpi-card" style="margin:0" aria-label="Cycle time, last 20 cycles, average 58 min. Bars per cycle against a target of 60 and a limit of 75: 5 cycles over the target and 1 over the limit."><div class="ds-kpi-card__head"><span class="ds-kpi-card__label">Cycle time</span><span class="ds-kpi-card__summary">Last 20 cycles · average 58 min</span></div><div class="ds-kpi-legend"><span><i style="background:var(--chart-category-1)"></i>Within target</span><span><i style="background:var(--chart-below-plan)"></i>Over target</span><span><i style="background:var(--chart-far-below)"></i>Over limit</span><span><i class="is-target"></i>Target</span><span><i class="is-target" style="border-top-color:var(--chart-far-below)"></i>Limit</span></div><svg viewBox="0 0 358 188" width="358" height="188" class="ds-kpi-chart" aria-hidden="true"><text x="26" y="10" text-anchor="end" style="font:400 11px var(--font);fill:var(--text-secondary)">90</text><line x1="42" y1="0.0" x2="358" y2="0.0" style="stroke:var(--border-divider);stroke-width:1"/><text x="26" y="56.0" text-anchor="end" style="font:400 11px var(--font);fill:var(--text-secondary)">60</text><line x1="42" y1="52.0" x2="358" y2="52.0" style="stroke:var(--border-divider);stroke-width:1"/><text x="26" y="108.0" text-anchor="end" style="font:400 11px var(--font);fill:var(--text-secondary)">30</text><line x1="42" y1="104.0" x2="358" y2="104.0" style="stroke:var(--border-divider);stroke-width:1"/><text x="26" y="156" text-anchor="end" style="font:400 11px var(--font);fill:var(--text-secondary)">0</text><text x="49.90" y="184" text-anchor="middle" style="font:400 11px var(--font);fill:var(--text-secondary)">1</text><text x="113.10" y="184" text-anchor="middle" style="font:400 11px var(--font);fill:var(--text-secondary)">5</text><text x="192.10" y="184" text-anchor="middle" style="font:400 11px var(--font);fill:var(--text-secondary)">10</text><text x="271.10" y="184" text-anchor="middle" style="font:400 11px var(--font);fill:var(--text-secondary)">15</text><text x="350.10" y="184" text-anchor="middle" style="font:400 11px var(--font);fill:var(--text-secondary)">20</text><rect x="44.90" y="65.87" width="10.00" height="90.13" style="fill:var(--chart-category-1)"/><rect x="60.70" y="55.47" width="10.00" height="100.53" style="fill:var(--chart-category-1)"/><rect x="76.50" y="50.27" width="10.00" height="105.73" style="fill:var(--chart-below-plan)"/><rect x="92.30" y="71.07" width="10.00" height="84.93" style="fill:var(--chart-category-1)"/><rect x="108.10" y="60.67" width="10.00" height="95.33" style="fill:var(--chart-category-1)"/><rect x="123.90" y="46.80" width="10.00" height="109.20" style="fill:var(--chart-below-plan)"/><rect x="139.70" y="57.20" width="10.00" height="98.80" style="fill:var(--chart-category-1)"/><rect x="155.50" y="31.20" width="10.00" height="124.80" style="fill:var(--chart-below-plan)"/><rect x="171.30" y="62.40" width="10.00" height="93.60" style="fill:var(--chart-category-1)"/><rect x="187.10" y="69.33" width="10.00" height="86.67" style="fill:var(--chart-category-1)"/><rect x="202.90" y="53.73" width="10.00" height="102.27" style="fill:var(--chart-category-1)"/><rect x="218.70" y="20.80" width="10.00" height="135.20" style="fill:var(--chart-far-below)"/><rect x="234.50" y="58.93" width="10.00" height="97.07" style="fill:var(--chart-category-1)"/><rect x="250.30" y="64.13" width="10.00" height="91.87" style="fill:var(--chart-category-1)"/><rect x="266.10" y="48.53" width="10.00" height="107.47" style="fill:var(--chart-below-plan)"/><rect x="281.90" y="55.47" width="10.00" height="100.53" style="fill:var(--chart-category-1)"/><rect x="297.70" y="67.60" width="10.00" height="88.40" style="fill:var(--chart-category-1)"/><rect x="313.50" y="41.60" width="10.00" height="114.40" style="fill:var(--chart-below-plan)"/><rect x="329.30" y="60.67" width="10.00" height="95.33" style="fill:var(--chart-category-1)"/><rect x="345.10" y="52.00" width="10.00" height="104.00" style="fill:var(--chart-category-1)"/><line x1="42" y1="156" x2="358" y2="156" style="stroke:var(--border-default);stroke-width:1"/><line x1="42" y1="52.0" x2="358" y2="52.0" style="stroke:var(--chart-target);stroke-width:1.5;stroke-dasharray:4 3"/><line x1="42" y1="26.0" x2="358" y2="26.0" style="stroke:var(--chart-far-below);stroke-width:1.5;stroke-dasharray:4 3"/></svg></figure>
```

## Line

The same kind of values as a line that turns orange below the target. A fainter line projects ahead; a dot marks the latest value.

```example Line
<figure class="ds-kpi-card" style="margin:0" aria-label="Output, 1,190 units, down 2.1%. A line every two hours against a target of 70, with a projection."><div class="ds-kpi-card__head"><span class="ds-kpi-card__label">Output</span><span class="ds-kpi-card__row"><span class="ds-kpi-card__value">1,190<small>units</small></span><span class="ds-lozenge ds-lozenge--danger ds-lozenge--no-led">−2.1%</span></span></div><div class="ds-kpi-legend"><span><i class="is-line" style="background:var(--chart-category-1)"></i>On target</span><span><i class="is-line" style="background:var(--chart-below-plan)"></i>Below target</span><span><i class="is-target"></i>Target</span></div><svg viewBox="0 0 358 188" width="358" height="188" class="ds-kpi-chart" aria-hidden="true"><defs><clipPath id="la89"><rect x="71.37" y="0" width="80.35" height="188"/><rect x="209.41" y="0" width="10.34" height="188"/><rect x="336.05" y="0" width="21.95" height="188"/></clipPath><clipPath id="lb90"><rect x="42" y="0" width="29.37" height="188"/><rect x="151.72" y="0" width="57.69" height="188"/><rect x="219.75" y="0" width="116.3" height="188"/></clipPath><linearGradient id="lga91" x1="0" y1="0" x2="0" y2="156" gradientUnits="userSpaceOnUse"><stop offset="0" style="stop-color:var(--chart-category-1);stop-opacity:.5"/><stop offset=".5" style="stop-color:var(--chart-category-1);stop-opacity:.38"/><stop offset="1" style="stop-color:var(--chart-category-1);stop-opacity:0"/></linearGradient><linearGradient id="lgb92" x1="0" y1="0" x2="0" y2="156" gradientUnits="userSpaceOnUse"><stop offset="0" style="stop-color:var(--chart-below-plan);stop-opacity:.5"/><stop offset=".5" style="stop-color:var(--chart-below-plan);stop-opacity:.38"/><stop offset="1" style="stop-color:var(--chart-below-plan);stop-opacity:0"/></linearGradient></defs><text x="26" y="10" text-anchor="end" style="font:400 11px var(--font);fill:var(--text-secondary)">120</text><line x1="42" y1="0.0" x2="358" y2="0.0" style="stroke:var(--border-divider);stroke-width:1"/><text x="26" y="56.0" text-anchor="end" style="font:400 11px var(--font);fill:var(--text-secondary)">80</text><line x1="42" y1="52.0" x2="358" y2="52.0" style="stroke:var(--border-divider);stroke-width:1"/><text x="26" y="108.0" text-anchor="end" style="font:400 11px var(--font);fill:var(--text-secondary)">40</text><line x1="42" y1="104.0" x2="358" y2="104.0" style="stroke:var(--border-divider);stroke-width:1"/><text x="26" y="156" text-anchor="end" style="font:400 11px var(--font);fill:var(--text-secondary)">0</text><text x="55.17" y="184" text-anchor="middle" style="font:400 11px var(--font);fill:var(--text-secondary)">12AM</text><text x="134.17" y="184" text-anchor="middle" style="font:400 11px var(--font);fill:var(--text-secondary)">6AM</text><text x="213.17" y="184" text-anchor="middle" style="font:400 11px var(--font);fill:var(--text-secondary)">12PM</text><text x="292.17" y="184" text-anchor="middle" style="font:400 11px var(--font);fill:var(--text-secondary)">6PM</text><path d="M55.17,156 L55.17,75.4 L81.5,58.5 L107.83,50.7 L134.17,54.6 L160.5,70.2 L186.83,80.6 L213.17,62.4 L239.5,72.8 L265.83,76.7 L292.17,84.5 L292.17,156 Z" clip-path="url(#la89)" style="fill:url(#lga91)"/><path d="M55.17,156 L55.17,75.4 L81.5,58.5 L107.83,50.7 L134.17,54.6 L160.5,70.2 L186.83,80.6 L213.17,62.4 L239.5,72.8 L265.83,76.7 L292.17,84.5 L292.17,156 Z" clip-path="url(#lb90)" style="fill:url(#lgb92)"/><line x1="42" y1="156" x2="358" y2="156" style="stroke:var(--border-default);stroke-width:1"/><line x1="42" y1="65.0" x2="358" y2="65.0" style="stroke:var(--chart-target);stroke-width:1.5;stroke-dasharray:4 3"/><polyline points="55.17,75.4 81.5,58.5 107.83,50.7 134.17,54.6 160.5,70.2 186.83,80.6 213.17,62.4 239.5,72.8 265.83,76.7 292.17,84.5" clip-path="url(#la89)" style="fill:none;stroke:var(--chart-category-1);stroke-width:2;stroke-linejoin:round;stroke-linecap:round"/><polyline points="292.17,84.5 318.5,70.2 344.83,62.4" clip-path="url(#la89)" style="fill:none;stroke:var(--chart-category-1);stroke-width:2;stroke-linejoin:round;stroke-linecap:round;opacity:0.4"/><polyline points="55.17,75.4 81.5,58.5 107.83,50.7 134.17,54.6 160.5,70.2 186.83,80.6 213.17,62.4 239.5,72.8 265.83,76.7 292.17,84.5" clip-path="url(#lb90)" style="fill:none;stroke:var(--chart-below-plan);stroke-width:2;stroke-linejoin:round;stroke-linecap:round"/><polyline points="292.17,84.5 318.5,70.2 344.83,62.4" clip-path="url(#lb90)" style="fill:none;stroke:var(--chart-below-plan);stroke-width:2;stroke-linejoin:round;stroke-linecap:round;opacity:0.4"/><circle cx="292.17" cy="84.5" r="4" style="fill:var(--chart-below-plan);stroke:var(--background-card);stroke-width:2"/></svg></figure>
```

## Doughnut

Parts of a whole, with the total in the centre and the values as its legend.

```example Doughnut
<figure class="ds-kpi-card" style="margin:0" aria-label="Orders by channel: Direct 42%, Partner 28%, Online 20%, Other 10%."><div class="ds-kpi-card__head"><span class="ds-kpi-card__label">Orders by channel</span><span class="ds-kpi-card__row"><span class="ds-kpi-card__value">1,248<small>orders</small></span></span></div><div class="ds-kpi-donut"><svg viewBox="0 0 140 140" width="140" height="140" aria-hidden="true"><circle cx="70" cy="70" r="55" transform="rotate(-90 70 70)" style="fill:none;stroke:var(--chart-category-1);stroke-width:30;stroke-dasharray:145.14 200.43;stroke-dashoffset:0.00"/><circle cx="70" cy="70" r="55" transform="rotate(-90 70 70)" style="fill:none;stroke:var(--chart-category-2);stroke-width:30;stroke-dasharray:96.76 248.81;stroke-dashoffset:-145.14"/><circle cx="70" cy="70" r="55" transform="rotate(-90 70 70)" style="fill:none;stroke:var(--chart-category-3);stroke-width:30;stroke-dasharray:69.12 276.46;stroke-dashoffset:-241.90"/><circle cx="70" cy="70" r="55" transform="rotate(-90 70 70)" style="fill:none;stroke:var(--chart-category-4);stroke-width:30;stroke-dasharray:34.56 311.02;stroke-dashoffset:-311.02"/><text x="70" y="72" text-anchor="middle" style="font:700 20px var(--font);fill:var(--text-primary)">1,248</text><text x="70" y="88" text-anchor="middle" style="font:400 11px var(--font);fill:var(--text-secondary)">Total</text></svg><div class="ds-kpi-break"><span><span class="ds-kpi-name"><i style="background:var(--chart-category-1)"></i>Direct</span><span>42%</span></span><span><span class="ds-kpi-name"><i style="background:var(--chart-category-2)"></i>Partner</span><span>28%</span></span><span><span class="ds-kpi-name"><i style="background:var(--chart-category-3)"></i>Online</span><span>20%</span></span><span><span class="ds-kpi-name"><i style="background:var(--chart-category-4)"></i>Other</span><span>10%</span></span></div></div></figure>
```

## Gauge

The current value against capacity, with a tick at the target.

```example Gauge
<figure class="ds-kpi-card" style="margin:0" aria-label="Capacity used: 72%, target 80%."><div class="ds-kpi-card__head"><span class="ds-kpi-card__label">Capacity used</span><span class="ds-kpi-card__row"><span class="ds-kpi-card__value">720<small>of 1,000</small></span></span></div><div class="ds-kpi-legend"><span><i class="is-tick" style="background:var(--chart-target)"></i>Target</span></div><div class="ds-kpi-gauge"><svg viewBox="0 0 236 122" width="236" height="122" aria-hidden="true"><path d="M42.0,100.0 A76,76 0 0 1 194.0,100.0" style="fill:none;stroke:var(--background-tab-strip);stroke-width:16"/><path d="M42.0,100.0 A76,76 0 0 1 166.44,41.44" style="fill:none;stroke:var(--chart-category-1);stroke-width:16"/><line x1="168.97" y1="62.97" x2="190.0" y2="47.69" style="stroke:var(--chart-target);stroke-width:2"/><text x="118" y="88" text-anchor="middle" style="font:700 20px var(--font);fill:var(--text-primary)">72%</text><text x="118" y="104" text-anchor="middle" style="font:400 11px var(--font);fill:var(--text-secondary)">of capacity</text><text x="42.0" y="118" text-anchor="middle" style="font:400 11px var(--font);fill:var(--text-secondary)">0</text><text x="194.0" y="118" text-anchor="middle" style="font:400 11px var(--font);fill:var(--text-secondary)">Capacity</text></svg></div></figure>
```

## Stacked bar

The same parts as one bar, with a legend of names, shares and values. The card hugs its height.

```example Stacked bar
<figure class="ds-kpi-card ds-kpi-card--hug" style="margin:0" aria-label="Orders by channel: Direct 42%, Partner 28%, Online 20%, Other 10%."><div class="ds-kpi-card__head"><span class="ds-kpi-card__label">Orders by channel</span><span class="ds-kpi-card__row"><span class="ds-kpi-card__value">1,248<small>orders</small></span></span></div><div class="ds-kpi-stack"><div class="ds-kpi-stack__bar"><span style="width:42%;background:var(--chart-category-1)"></span><span style="width:28%;background:var(--chart-category-2)"></span><span style="width:20%;background:var(--chart-category-3)"></span><span style="width:10%;background:var(--chart-category-4)"></span></div><div class="ds-kpi-stack__break"><span><span class="ds-kpi-name"><i style="background:var(--chart-category-1)"></i>Direct</span><span class="ds-kpi-vals"><span>42%</span><span>524</span></span></span><span><span class="ds-kpi-name"><i style="background:var(--chart-category-2)"></i>Partner</span><span class="ds-kpi-vals"><span>28%</span><span>349</span></span></span><span><span class="ds-kpi-name"><i style="background:var(--chart-category-3)"></i>Online</span><span class="ds-kpi-vals"><span>20%</span><span>250</span></span></span><span><span class="ds-kpi-name"><i style="background:var(--chart-category-4)"></i>Other</span><span class="ds-kpi-vals"><span>10%</span><span>125</span></span></span></div></div></figure>
```

## Sankey

A flow from sources, through one place, to where things go.

```example Sankey
<figure class="ds-kpi-card" style="margin:0" aria-label="Flow of stock: sources A to D into the warehouse; 88% shipped, 12% returned."><div class="ds-kpi-card__head"><span class="ds-kpi-card__label">Flow of stock</span><span class="ds-kpi-card__row"><span class="ds-kpi-card__value">1,248<small>units</small></span></span></div><svg viewBox="0 0 358 215" width="358" height="215" class="ds-kpi-chart" aria-hidden="true"><path d="M8,13.50 C91.5,13.50 91.5,22.50 175,22.50 L175,93.90 C91.5,93.90 91.5,84.90 8,84.90 Z" style="fill:var(--chart-category-1);opacity:0.35"/><path d="M8,90.90 C91.5,90.90 91.5,93.90 175,93.90 L175,141.50 C91.5,141.50 91.5,138.50 8,138.50 Z" style="fill:var(--chart-category-2);opacity:0.35"/><path d="M8,144.50 C91.5,144.50 91.5,141.50 175,141.50 L175,175.50 C91.5,175.50 91.5,178.50 8,178.50 Z" style="fill:var(--chart-category-3);opacity:0.35"/><path d="M8,184.50 C91.5,184.50 91.5,175.50 175,175.50 L175,192.50 C91.5,192.50 91.5,201.50 8,201.50 Z" style="fill:var(--chart-category-4);opacity:0.35"/><path d="M183,22.50 C266.5,22.50 266.5,19.50 350,19.50 L350,169.10 C266.5,169.10 266.5,172.10 183,172.10 Z" style="fill:var(--chart-target);opacity:0.25"/><path d="M183,172.10 C266.5,172.10 266.5,175.10 350,175.10 L350,195.50 C266.5,195.50 266.5,192.50 183,192.50 Z" style="fill:var(--chart-target);opacity:0.25"/><rect x="0" y="13.50" width="8" height="71.40" style="fill:var(--chart-category-1)"/><text x="14" y="53.2" text-anchor="start" style="font:400 11px var(--font);fill:var(--text-primary)">Source A 42%</text><rect x="0" y="90.90" width="8" height="47.60" style="fill:var(--chart-category-2)"/><text x="14" y="118.7" text-anchor="start" style="font:400 11px var(--font);fill:var(--text-primary)">Source B 28%</text><rect x="0" y="144.50" width="8" height="34.00" style="fill:var(--chart-category-3)"/><text x="14" y="165.5" text-anchor="start" style="font:400 11px var(--font);fill:var(--text-primary)">Source C 20%</text><rect x="0" y="184.50" width="8" height="17.00" style="fill:var(--chart-category-4)"/><text x="14" y="197.0" text-anchor="start" style="font:400 11px var(--font);fill:var(--text-primary)">Source D 10%</text><rect x="175" y="22.50" width="8" height="170.00" style="fill:var(--chart-target)"/><text x="179" y="16.5" text-anchor="middle" style="font:400 11px var(--font);fill:var(--text-primary)">Warehouse</text><rect x="350" y="19.50" width="8" height="149.60" style="fill:var(--chart-target)"/><text x="344" y="98.3" text-anchor="end" style="font:400 11px var(--font);fill:var(--text-primary)">Shipped 88%</text><rect x="350" y="175.10" width="8" height="20.40" style="fill:var(--chart-target)"/><text x="344" y="189.3" text-anchor="end" style="font:400 11px var(--font);fill:var(--text-primary)">Returned 12%</text></svg></figure>
```

## Duration bar

The steps of one cycle as a single bar, with each step's minutes inside and a minutes axis. Here the legend sits below the chart. The card hugs its height.

```example Duration bar
<figure class="ds-kpi-card ds-kpi-card--hug ds-kpi-card--legend-below" style="margin:0" aria-label="Cycle time, 169 min: load 40, run 43, wait 39, unload 47 minutes."><div class="ds-kpi-card__head"><span class="ds-kpi-card__label">Cycle time</span><span class="ds-kpi-card__row"><span class="ds-kpi-card__value">169<small>min</small></span></span></div><svg viewBox="0 0 356 46" width="356" height="46" class="ds-kpi-chart" aria-hidden="true"><rect x="0.00" y="0.00" width="79.11" height="24.00" style="fill:var(--chart-category-1)"/><text x="39.56" y="16.5" text-anchor="middle" style="font:600 12px var(--font);fill:var(--text-on-chart)">40</text><rect x="79.11" y="0.00" width="85.04" height="24.00" style="fill:var(--chart-category-2)"/><text x="121.63" y="16.5" text-anchor="middle" style="font:600 12px var(--font);fill:var(--text-on-bold)">43</text><rect x="164.16" y="0.00" width="77.13" height="24.00" style="fill:var(--chart-category-3)"/><text x="202.72" y="16.5" text-anchor="middle" style="font:600 12px var(--font);fill:var(--text-on-bold)">39</text><rect x="241.29" y="0.00" width="92.96" height="24.00" style="fill:var(--chart-category-4)"/><text x="287.77" y="16.5" text-anchor="middle" style="font:600 12px var(--font);fill:var(--text-on-chart)">47</text><rect x="0.00" y="24.00" width="356.00" height="1.00" style="fill:var(--border-default)"/><rect x="0.00" y="24.00" width="1.00" height="5.00" style="fill:var(--border-default)"/><text x="0.00" y="42" text-anchor="start" style="font:400 11px var(--font);fill:var(--text-secondary)">0</text><rect x="59.33" y="24.00" width="1.00" height="5.00" style="fill:var(--border-default)"/><text x="59.83" y="42" text-anchor="middle" style="font:400 11px var(--font);fill:var(--text-secondary)">30</text><rect x="118.67" y="24.00" width="1.00" height="5.00" style="fill:var(--border-default)"/><text x="119.17" y="42" text-anchor="middle" style="font:400 11px var(--font);fill:var(--text-secondary)">60</text><rect x="178.00" y="24.00" width="1.00" height="5.00" style="fill:var(--border-default)"/><text x="178.50" y="42" text-anchor="middle" style="font:400 11px var(--font);fill:var(--text-secondary)">90</text><rect x="237.33" y="24.00" width="1.00" height="5.00" style="fill:var(--border-default)"/><text x="237.83" y="42" text-anchor="middle" style="font:400 11px var(--font);fill:var(--text-secondary)">120</text><rect x="296.67" y="24.00" width="1.00" height="5.00" style="fill:var(--border-default)"/><text x="297.17" y="42" text-anchor="middle" style="font:400 11px var(--font);fill:var(--text-secondary)">150</text><rect x="355.00" y="24.00" width="1.00" height="5.00" style="fill:var(--border-default)"/><text x="356.00" y="42" text-anchor="end" style="font:400 11px var(--font);fill:var(--text-secondary)">180 min</text></svg><div class="ds-kpi-legend"><span><i style="background:var(--chart-category-1)"></i>Load</span><span><i style="background:var(--chart-category-2)"></i>Run</span><span><i style="background:var(--chart-category-3)"></i>Wait</span><span><i style="background:var(--chart-category-4)"></i>Unload</span></div></figure>
```

# Specs

## Anatomy

```tree
KPI graph      388 × 297 in the library (fills its column; Stacked bar and Duration bar hug their height), padding 10/16, gap 10
               background/card, 1 px border/default, radius 5, elevation/card
  Header       gap 6
    Label      Section title, text/secondary
    Value row  the value in Key value with its unit in Body large; the change at the right
               a Lozenge without the dot: Success for a rise, Danger for a fall
    Summary    optional, in place of the value row: Body, text/secondary
  Legend       above the chart (default) or below it; 8 px markers, Body, text/secondary
               the target and the limit as dashed lines
  Chart        fills the rest
```

## Chart colours

| Part | Token |
|---|---|
| On target | `chart/category-1` |
| Past the target | `chart/below-plan` |
| Past the limit | `chart/far-below` |
| Target line | `chart/target`, 1.5 px, dashed 4 and 3 |
| Limit line | `chart/far-below`, 1.5 px, dashed 4 and 3 |
| Gridlines, baseline | `border/divider`, `border/default` |
| Axis labels | `Label`, `text/secondary` |
| Categories, in order | `chart/category-1` to `chart/category-4` |
| Areas | The line's colour fading 50 → 38 → 0 % |
| Gauge track | `background/tab-strip`, 16 px |
| Duration parts | `chart/category-1` onwards, in order, 24 high; the minutes in `Body strong`, `text/on-chart` or `text/on-bold`, whichever reads better on the part |
| Duration axis | a 1 px baseline and 1 × 5 ticks in `border/default`; labels in `Label`, `text/secondary`, the last with its unit |

## Properties

| Property | Values |
|---|---|
| Type | Bar (default), Line, Doughnut, Gauge, Sankey, Stacked bar, Duration bar |
| Legend | Above (default), Below; Doughnut, Sankey and Stacked bar carry their breakdown instead |
| Lines, on Bar | Target (default), Target and limit, None |
| Show value, Show change | True (default), False |
| Show summary | False (default), True: a summary line in place of the value row |
| Show limit | False (default), True: the legend's Over limit and Limit entries |
| Label, Value, Unit, Summary | Text |

# Usage

## Usage

- Use a KPI graph on dashboards, for a value people track over time or as parts of a whole. See [KPI tiles and graphs](#/patterns/kpi).
- Bar for values per period, Line for a running trend, Doughnut or Stacked bar for up to four parts, Gauge for a value against capacity, Sankey for a flow through one place, Duration bar for the steps of a cycle.
- Bar can show a target, or a target and a limit. Bars past the target are `chart/below-plan`, past the limit `chart/far-below`.
- The legend goes above the chart by default, or below it.
- Show the target whenever there is one, and keep it at the same value across the cards that share it.
- Use the categories in order, and the same order everywhere.

## Accessibility

- **Screen reader:** give each card a text summary of what the chart shows, such as "Output, 1,248 units, up 4.2%". Offer the numbers as a table for people who need them.
- **Not colour alone:** orange marks values past the target and red past the limit, and the dashed lines show both too. Parts of a whole have their names and values in the legend, and duration parts their minutes inside.
- **Contrast:** axis labels and legends meet 4.5:1. `chart/far-below` is 3.6:1 against the card in light mode and 4.6:1 in dark. The minutes inside duration parts are 4.9:1 on category 1 and 4.6:1 on category 4 (`text/on-chart`, light mode; 5.3:1 and 5.8:1 in dark), and 5.9:1 on category 2 and 4.9:1 on category 3 (`text/on-bold`, light mode). Known issues, light mode: `chart/below-plan` is 1.9:1 against the card, under the 3:1 graphics need; the four category colours meet 3:1 against the card but are close to each other, so rely on the legend. Known issue, dark mode: the minutes on categories 2 and 3 are 3.9:1 and 3.8:1; these colours change between modes and no fixed text colour reaches 4.5:1 on them in both. Known issue, both modes: a gauge's track is 1.1:1 against the card, so its empty part hardly shows; the value above the gauge says how full it is.

## Related

- [KPI tile](#/components/kpi-tile), [Sparkline](#/components/sparkline), [Lozenge](#/components/lozenge), [Legend item](#/components/legend-item)
- [KPI tiles and graphs](#/patterns/kpi)

# Changelog

| Date | Change |
|---|---|
| 29 Dec 2026 | The contrast of a gauge's track is listed as a known issue |
| 15 Dec 2026 | Both platforms: Bar can show a target and a limit, past the limit in `chart/far-below`; a summary line can take the value's place; the legend goes above or below the chart; new Duration bar type. Padding 10/16 and header gap 6 (were 10/15 and 5) |
| 14 Dec 2026 | The value takes Key value, Medium on both platforms (it was Bold) |
| 4 Dec 2026 | Full page: an example of each type with invented data; specs, usage and accessibility |
| 3 Dec 2026 | Added to the catalogue |
