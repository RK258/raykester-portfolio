import { Component } from '@angular/core';

@Component({
  selector: 'app-hero-illustration',
  host: { class: 'block' },
  template: `
    <svg
      viewBox="0 0 680 360"
      width="680"
      height="360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      class="block h-auto w-full select-none"
      aria-hidden="true"
      focusable="false"
      data-hero-illustration="true"
    >
      <!-- Subtle Desk Baseline -->
      <line
        x1="12"
        y1="338"
        x2="668"
        y2="338"
        stroke="var(--app-illus-muted)"
        stroke-width="1.5"
        stroke-linecap="round"
      />

      <!-- 1. Desktop Monitor (background center-left) -->
      <g stroke="var(--app-illus-stroke)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <polygon
          points="262,282 308,282 318,330 252,330"
          fill="var(--app-illus-surface)"
        />
        <rect
          x="224"
          y="330"
          width="122"
          height="8"
          rx="3"
          fill="var(--app-illus-surface)"
        />
        <rect
          x="145"
          y="78"
          width="280"
          height="206"
          rx="12"
          fill="var(--app-illus-surface)"
        />
        <rect
          x="157"
          y="90"
          width="256"
          height="162"
          rx="4"
          fill="var(--app-illus-screen-primary)"
        />
        <circle cx="285" cy="268" r="5" fill="none" />
      </g>

      <!-- 2. Floating Secure Code Editor Window -->
      <g stroke="var(--app-illus-stroke)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <rect
          x="202"
          y="36"
          width="124"
          height="160"
          rx="8"
          fill="var(--app-illus-panel-dark)"
        />
        <path
          d="M202 44a8 8 0 0 1 8-8h108a8 8 0 0 1 8 8v10H202V44Z"
          fill="var(--app-illus-surface)"
        />
        <circle cx="213" cy="45" r="2.2" fill="var(--app-illus-stroke)" stroke="none" />
        <circle cx="222" cy="45" r="2.2" fill="var(--app-illus-code-accent)" stroke="none" />
        <circle cx="231" cy="45" r="2.2" fill="var(--app-illus-code-highlight)" stroke="none" />

        <!-- Syntax Lines -->
        <g stroke-width="3.2">
          <line x1="215" y1="68" x2="219" y2="68" stroke="var(--app-illus-muted)" />
          <line x1="227" y1="68" x2="242" y2="68" stroke="var(--app-illus-code-accent)" />
          <line x1="249" y1="68" x2="288" y2="68" stroke="var(--app-illus-code-highlight)" />

          <line x1="215" y1="83" x2="219" y2="83" stroke="var(--app-illus-muted)" />
          <line x1="227" y1="83" x2="256" y2="83" stroke="var(--app-illus-code-highlight)" />
          <line x1="263" y1="83" x2="294" y2="83" stroke="var(--app-illus-code-accent)" />

          <line x1="215" y1="98" x2="219" y2="98" stroke="var(--app-illus-muted)" />
          <line x1="227" y1="98" x2="248" y2="98" stroke="var(--app-illus-code-accent)" />
          <line x1="255" y1="98" x2="274" y2="98" stroke="var(--app-illus-code-highlight)" />

          <line x1="215" y1="113" x2="219" y2="113" stroke="var(--app-illus-muted)" />
          <line x1="227" y1="113" x2="269" y2="113" stroke="var(--app-illus-code-highlight)" />

          <line x1="215" y1="128" x2="219" y2="128" stroke="var(--app-illus-muted)" />
          <line x1="227" y1="128" x2="246" y2="128" stroke="var(--app-illus-code-highlight)" />
          <line x1="253" y1="128" x2="296" y2="128" stroke="var(--app-illus-code-accent)" />

          <line x1="215" y1="143" x2="219" y2="143" stroke="var(--app-illus-muted)" />
          <line x1="227" y1="143" x2="258" y2="143" stroke="var(--app-illus-code-accent)" />
          <line x1="265" y1="143" x2="282" y2="143" stroke="var(--app-illus-code-highlight)" />

          <line x1="215" y1="158" x2="219" y2="158" stroke="var(--app-illus-muted)" />
          <line x1="227" y1="158" x2="262" y2="158" stroke="var(--app-illus-code-highlight)" />

          <line x1="215" y1="173" x2="219" y2="173" stroke="var(--app-illus-muted)" />
          <line x1="227" y1="173" x2="242" y2="173" stroke="var(--app-illus-code-accent)" />
        </g>
      </g>

      <!-- 3. Laptop (bottom-right mid-ground) -->
      <g stroke="var(--app-illus-stroke)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <rect
          x="358"
          y="184"
          width="174"
          height="142"
          rx="10"
          fill="var(--app-illus-surface)"
        />
        <rect
          x="368"
          y="194"
          width="154"
          height="118"
          rx="4"
          fill="var(--app-illus-screen-secondary)"
        />
        <!-- Subtle Audit / Status Lines on Laptop Screen -->
        <line x1="382" y1="216" x2="424" y2="216" stroke="var(--app-illus-code-accent)" stroke-width="3" />
        <line x1="382" y1="232" x2="414" y2="232" stroke="var(--app-illus-muted)" stroke-width="2.5" />
        <line x1="382" y1="246" x2="428" y2="246" stroke="var(--app-illus-muted)" stroke-width="2.5" />
        <line x1="382" y1="260" x2="408" y2="260" stroke="var(--app-illus-code-accent)" stroke-width="2.5" />

        <rect
          x="338"
          y="324"
          width="214"
          height="14"
          rx="4"
          fill="var(--app-illus-surface)"
        />
        <path
          d="M426 324h38v4a3 3 0 0 1-3 3h-32a3 3 0 0 1-3-3v-4Z"
          fill="var(--app-illus-surface)"
        />
      </g>

      <!-- 4. Floating Security Verification Window -->
      <g stroke="var(--app-illus-stroke)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <rect
          x="438"
          y="136"
          width="158"
          height="142"
          rx="10"
          fill="var(--app-illus-surface)"
        />
        <path
          d="M438 146a10 10 0 0 1 10-10h138a10 10 0 0 1 10 10v14H438v-14Z"
          fill="var(--app-illus-panel-dark)"
        />
        <circle cx="451" cy="148" r="2.4" fill="var(--app-illus-surface)" stroke="none" />
        <circle cx="461" cy="148" r="2.4" fill="var(--app-illus-code-accent)" stroke="none" />
        <circle cx="471" cy="148" r="2.4" fill="var(--app-illus-code-highlight)" stroke="none" />

        <!-- Stacked Status / Token Swatches -->
        <rect x="456" y="176" width="20" height="20" rx="4" fill="var(--app-illus-panel-dark)" />
        <rect x="456" y="206" width="20" height="20" rx="4" fill="var(--app-illus-screen-secondary)" />
        <rect x="456" y="236" width="20" height="20" rx="4" fill="var(--app-illus-screen-primary)" />

        <!-- Vector Verification Ring + Security Shield -->
        <circle
          cx="536"
          cy="216"
          r="35"
          fill="none"
          stroke="var(--app-illus-code-accent)"
          stroke-width="3"
        />
        <!-- Cardinal Control Nodes -->
        <rect x="532.5" y="177.5" width="7" height="7" fill="var(--app-illus-surface)" stroke="var(--app-illus-code-accent)" stroke-width="2" />
        <rect x="532.5" y="247.5" width="7" height="7" fill="var(--app-illus-surface)" stroke="var(--app-illus-code-accent)" stroke-width="2" />
        <rect x="497.5" y="212.5" width="7" height="7" fill="var(--app-illus-surface)" stroke="var(--app-illus-code-accent)" stroke-width="2" />
        <rect x="567.5" y="212.5" width="7" height="7" fill="var(--app-illus-surface)" stroke="var(--app-illus-code-accent)" stroke-width="2" />

        <!-- Security Shield + Checkmark -->
        <path
          d="M536 196l17 6v13c0 10.5-7 19.5-17 23-10-3.5-17-12.5-17-23v-13l17-6Z"
          fill="var(--app-illus-screen-secondary)"
        />
        <path
          d="M528 216l5.5 5.5 11-11"
          fill="none"
          stroke="var(--app-illus-stroke)"
          stroke-width="2.75"
        />
      </g>

      <!-- 5. Horizontal Technical Handbook (far left) -->
      <g stroke="var(--app-illus-stroke)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path
          d="M28 302h74v36H28a14 14 0 0 1-14-14v-8a14 14 0 0 1 14-14Z"
          fill="var(--app-illus-screen-primary)"
        />
        <path
          d="M30 308h68v24H30a10 10 0 0 1-10-10v-4a10 10 0 0 1 10-10Z"
          fill="var(--app-illus-surface)"
        />
        <line x1="34" y1="316" x2="90" y2="316" stroke="var(--app-illus-muted)" stroke-width="1.75" />
        <line x1="34" y1="324" x2="90" y2="324" stroke="var(--app-illus-muted)" stroke-width="1.75" />
      </g>

      <!-- 6. Outlined Smartphone (left foreground) -->
      <g stroke="var(--app-illus-stroke)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <rect
          x="118"
          y="218"
          width="64"
          height="120"
          rx="10"
          fill="var(--app-illus-surface)"
        />
        <line x1="143" y1="226" x2="157" y2="226" stroke-width="2" />
        <rect
          x="124"
          y="234"
          width="52"
          height="86"
          rx="3"
          fill="var(--app-illus-panel-dark)"
        />
        <!-- Phone Screen Security Status -->
        <circle cx="137" cy="276" r="5" fill="var(--app-illus-code-accent)" stroke="none" />
        <line x1="147" y1="273" x2="167" y2="273" stroke="var(--app-illus-code-highlight)" stroke-width="2.5" />
        <line x1="147" y1="280" x2="161" y2="280" stroke="var(--app-illus-muted)" stroke-width="2.5" />
        <circle cx="150" cy="329" r="3.5" fill="none" stroke-width="2" />
      </g>

      <!-- 7. Circular </> Code Badge -->
      <g stroke="var(--app-illus-stroke)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="96" cy="230" r="42" fill="var(--app-illus-screen-secondary)" />
        <path d="M80 221l-10 9 10 9" fill="none" stroke-width="2.75" />
        <path d="M101 218l-10 24" fill="none" stroke-width="2.75" />
        <path d="M112 221l10 9-10 9" fill="none" stroke-width="2.75" />
      </g>

      <!-- 8. Minimal Mouse & Mug with Tea Tag (far right) -->
      <g stroke="var(--app-illus-stroke)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M568 338a17 17 0 0 1 34 0Z" fill="var(--app-illus-surface)" />
        <line x1="585" y1="321" x2="585" y2="329" stroke-width="2" />

        <path d="M652 292h8a8 8 0 0 1 8 8v14a8 8 0 0 1-8 8h-8" fill="none" />
        <path
          d="M614 282h38v48a8 8 0 0 1-8 8h-22a8 8 0 0 1-8-8v-48Z"
          fill="var(--app-illus-surface)"
        />
        <line x1="633" y1="282" x2="633" y2="300" stroke-width="2" />
        <rect
          x="626"
          y="300"
          width="14"
          height="18"
          rx="2"
          fill="var(--app-illus-screen-secondary)"
          stroke-width="2"
        />
      </g>
    </svg>
  `,
})
export class HeroIllustration {}
