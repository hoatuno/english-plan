(function () {
  const ICONS = {
    mensch: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="30" r="14" fill="#FDE68A" stroke="#1E293B" stroke-width="3"/>
      <path d="M38 26 Q50 14 62 26" fill="#334155"/>
      <circle cx="45" cy="30" r="2" fill="#1E293B"/>
      <circle cx="55" cy="30" r="2" fill="#1E293B"/>
      <path d="M45 36 Q50 40 55 36" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M26 82 C26 58 74 58 74 82 Z" fill="#60A5FA" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <path d="M42 58 L50 68 L58 58" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5" stroke-linejoin="round"/>
    </svg>`,

    mann: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="33" r="15" fill="#FCD34D" stroke="#1E293B" stroke-width="3"/>
      <path d="M35 28 C35 16 65 16 65 28 C62 22 38 22 35 28 Z" fill="#1E293B"/>
      <circle cx="44" cy="33" r="2" fill="#1E293B"/>
      <circle cx="56" cy="33" r="2" fill="#1E293B"/>
      <path d="M43 40 Q50 45 57 40" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M24 84 C24 60 76 60 76 84 Z" fill="#1D4ED8" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="50,60 45,76 50,82 55,76" fill="#EF4444" stroke="#1E293B" stroke-width="2"/>
    </svg>`,

    frau: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M30 48 C28 20 72 20 70 48 L74 62 L26 62 Z" fill="#92400E" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="50" cy="35" r="14" fill="#FDE68A" stroke="#1E293B" stroke-width="3"/>
      <path d="M36 30 Q50 20 64 30" fill="#92400E"/>
      <circle cx="45" cy="35" r="2" fill="#1E293B"/>
      <circle cx="55" cy="35" r="2" fill="#1E293B"/>
      <path d="M45 42 Q50 46 55 42" fill="none" stroke="#DC2626" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M26 84 C26 62 74 62 74 84 Z" fill="#F43F5E" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
    </svg>`,

    kind: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="40" r="15" fill="#FDE68A" stroke="#1E293B" stroke-width="3"/>
      <path d="M38 30 Q45 20 52 28 Q58 20 63 31" fill="#F59E0B" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="44" cy="40" r="2.2" fill="#1E293B"/>
      <circle cx="56" cy="40" r="2.2" fill="#1E293B"/>
      <circle cx="40" cy="44" r="2.5" fill="#FCA5A5"/>
      <circle cx="60" cy="44" r="2.5" fill="#FCA5A5"/>
      <path d="M44 46 Q50 52 56 46" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M30 82 C30 62 70 62 70 82 Z" fill="#34D399" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="50" cy="72" r="5" fill="#FBBF24" stroke="#1E293B" stroke-width="2"/>
    </svg>`,

    freund: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="36" cy="36" r="11" fill="#FDE68A" stroke="#1E293B" stroke-width="2.5"/>
      <path d="M26 32 Q36 22 46 32" fill="#334155"/>
      <path d="M18 76 C18 58 54 58 54 76 Z" fill="#3B82F6" stroke="#1E293B" stroke-width="2.5"/>
      <circle cx="64" cy="36" r="11" fill="#FCD34D" stroke="#1E293B" stroke-width="2.5"/>
      <path d="M54 32 Q64 22 74 32" fill="#78350F"/>
      <path d="M46 76 C46 58 82 58 82 76 Z" fill="#10B981" stroke="#1E293B" stroke-width="2.5"/>
      <path d="M44 22 C44 17 50 17 50 22 C50 17 56 17 56 22 C56 27 50 31 50 31 C50 31 44 27 44 22 Z" fill="#EF4444" stroke="#1E293B" stroke-width="2"/>
    </svg>`,

    familie: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="34" r="10" fill="#FDE68A" stroke="#1E293B" stroke-width="2.5"/>
      <path d="M16 76 C16 54 48 54 48 76 Z" fill="#3B82F6" stroke="#1E293B" stroke-width="2.5"/>
      <circle cx="68" cy="34" r="10" fill="#FDE68A" stroke="#1E293B" stroke-width="2.5"/>
      <path d="M52 76 C52 54 84 54 84 76 Z" fill="#EC4899" stroke="#1E293B" stroke-width="2.5"/>
      <circle cx="50" cy="52" r="8" fill="#FCD34D" stroke="#1E293B" stroke-width="2.5"/>
      <path d="M38 82 C38 66 62 66 62 82 Z" fill="#22C55E" stroke="#1E293B" stroke-width="2.5"/>
    </svg>`,

    name: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="16" y="28" width="68" height="46" rx="8" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
      <rect x="16" y="28" width="68" height="14" rx="6" fill="#2563EB" stroke="#1E293B" stroke-width="3"/>
      <circle cx="50" cy="24" r="4" fill="#CBD5E1" stroke="#1E293B" stroke-width="2"/>
      <line x1="28" y1="54" x2="72" y2="54" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="34" y1="64" x2="66" y2="64" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>
    </svg>`,

    wasser: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 16 C50 16 24 48 24 64 C24 78 36 86 50 86 C64 86 76 78 76 64 C76 48 50 16 50 16 Z" fill="#38BDF8" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <path d="M36 62 C36 70 41 75 47 76" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="38" cy="52" r="2.5" fill="#FFFFFF"/>
    </svg>`,

    kaffee: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M38 20 Q34 26 38 32" fill="none" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>
      <path d="M50 16 Q46 22 50 28" fill="none" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>
      <path d="M62 20 Q58 26 62 32" fill="none" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>
      <path d="M24 38 H68 V64 C68 76 58 82 46 82 C34 82 24 76 24 64 Z" fill="#FFFFFF" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <path d="M68 44 H76 C82 44 82 60 76 60 H68" fill="none" stroke="#1E293B" stroke-width="3"/>
      <ellipse cx="46" cy="40" rx="19" ry="5" fill="#78350F" stroke="#1E293B" stroke-width="2.5"/>
      <ellipse cx="46" cy="84" rx="28" ry="4" fill="#CBD5E1" stroke="#1E293B" stroke-width="2.5"/>
    </svg>`,

    tee: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 42 H68 V68 C68 78 58 84 45 84 C32 84 22 78 22 68 Z" fill="#FEF3C7" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <path d="M68 48 H76 C82 48 82 64 76 64 H68" fill="none" stroke="#1E293B" stroke-width="3"/>
      <ellipse cx="45" cy="42" rx="21" ry="5" fill="#D97706" stroke="#1E293B" stroke-width="2.5"/>
      <line x1="56" y1="42" x2="56" y2="56" stroke="#1E293B" stroke-width="2"/>
      <rect x="51" y="56" width="10" height="12" rx="2" fill="#16A34A" stroke="#1E293B" stroke-width="2"/>
      <path d="M38 22 Q45 30 38 36" fill="none" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M52 20 Q59 28 52 34" fill="none" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,

    milch: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <polygon points="22,34 42,20 56,34 22,34" fill="#DBEAFE" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <rect x="22" y="34" width="34" height="50" rx="3" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
      <rect x="22" y="48" width="34" height="22" fill="#3B82F6" stroke="#1E293B" stroke-width="2.5"/>
      <path d="M62 48 L66 84 H82 L86 48 Z" fill="#FFFFFF" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <path d="M64 56 L66 82 H82 L84 56 Z" fill="#F8FAFC"/>
    </svg>`,

    brot: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="68" width="72" height="10" rx="4" fill="#B45309" stroke="#1E293B" stroke-width="2.5"/>
      <path d="M22 68 V46 C22 30 78 30 78 46 V68 Z" fill="#F59E0B" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <path d="M30 68 V48 C30 38 70 38 70 48 V68 Z" fill="#FDE68A" stroke="#1E293B" stroke-width="2"/>
      <line x1="38" y1="38" x2="44" y2="46" stroke="#92400E" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="54" y1="37" x2="60" y2="45" stroke="#92400E" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,

    ei: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 68 Q50 88 80 68 Q76 54 50 56 Q24 54 20 68 Z" fill="#D97706" stroke="#1E293B" stroke-width="3"/>
      <ellipse cx="42" cy="48" rx="15" ry="20" transform="rotate(-12 42 48)" fill="#FEF3C7" stroke="#1E293B" stroke-width="3"/>
      <ellipse cx="59" cy="50" rx="14" ry="19" transform="rotate(14 59 50)" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
    </svg>`,

    fleisch: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 52 C18 32 42 20 66 28 C84 34 86 58 72 70 C58 82 30 74 24 52 Z" fill="#EF4444" stroke="#1E293B" stroke-width="3"/>
      <path d="M32 50 C28 36 46 28 64 34 C76 38 76 56 66 64 C56 72 36 66 32 50 Z" fill="#FCA5A5" opacity="0.45"/>
      <circle cx="48" cy="46" r="7" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
      <path d="M58 58 Q66 52 70 58" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
    </svg>`,

    apfel: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 32 C34 24 20 38 22 56 C24 76 38 84 50 78 C62 84 76 76 78 56 C80 38 66 24 50 32 Z" fill="#EF4444" stroke="#1E293B" stroke-width="3"/>
      <path d="M50 32 Q50 20 56 16" fill="none" stroke="#78350F" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M52 24 Q68 14 70 28 Q58 32 52 24 Z" fill="#22C55E" stroke="#1E293B" stroke-width="2.5"/>
      <path d="M32 46 Q34 38 40 38" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
    </svg>`,

    kartoffel: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 56 C18 38 34 26 56 28 C76 30 84 46 78 62 C72 78 30 78 22 56 Z" fill="#D97706" stroke="#1E293B" stroke-width="3"/>
      <circle cx="38" cy="46" r="2.5" fill="#78350F"/>
      <circle cx="54" cy="40" r="2" fill="#78350F"/>
      <circle cx="64" cy="54" r="2.5" fill="#78350F"/>
      <circle cx="46" cy="60" r="2" fill="#78350F"/>
      <path d="M30 42 Q36 34 46 34" fill="none" stroke="#FDE68A" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,

    essen: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="54" r="28" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
      <circle cx="50" cy="54" r="19" fill="#F1F5F9" stroke="#94A3B8" stroke-width="2"/>
      <circle cx="46" cy="52" r="7" fill="#F59E0B" stroke="#1E293B" stroke-width="2"/>
      <circle cx="58" cy="58" r="5" fill="#22C55E" stroke="#1E293B" stroke-width="2"/>
      <path d="M16 24 V44 M12 24 V34 M20 24 V34 M16 44 V78" fill="none" stroke="#475569" stroke-width="3" stroke-linecap="round"/>
      <path d="M84 24 V78 M84 24 C90 28 90 42 84 46" fill="none" stroke="#475569" stroke-width="3" stroke-linecap="round"/>
    </svg>`,

    zucker: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="24" y="48" width="24" height="24" rx="4" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
      <rect x="52" y="48" width="24" height="24" rx="4" fill="#F8FAFC" stroke="#1E293B" stroke-width="3"/>
      <rect x="38" y="24" width="24" height="24" rx="4" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
      <circle cx="46" cy="34" r="1.8" fill="#94A3B8"/>
      <circle cx="54" cy="38" r="1.8" fill="#94A3B8"/>
      <circle cx="34" cy="60" r="1.8" fill="#94A3B8"/>
      <circle cx="64" cy="60" r="1.8" fill="#94A3B8"/>
    </svg>`,

    salz: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M36 32 H64 L70 80 H30 Z" fill="#E0F2FE" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <path d="M38 28 C38 18 62 18 62 28 Z" fill="#94A3B8" stroke="#1E293B" stroke-width="3"/>
      <path d="M33 56 H67 L69 78 H31 Z" fill="#FFFFFF"/>
      <circle cx="46" cy="23" r="1.5" fill="#1E293B"/>
      <circle cx="50" cy="21" r="1.5" fill="#1E293B"/>
      <circle cx="54" cy="23" r="1.5" fill="#1E293B"/>
    </svg>`,

    haus: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <polygon points="16,48 50,18 84,48" fill="#EF4444" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <rect x="24" y="48" width="52" height="34" fill="#FEF3C7" stroke="#1E293B" stroke-width="3"/>
      <rect x="42" y="58" width="16" height="24" fill="#92400E" stroke="#1E293B" stroke-width="2.5"/>
      <rect x="29" y="56" width="9" height="9" fill="#60A5FA" stroke="#1E293B" stroke-width="2"/>
      <rect x="62" y="56" width="9" height="9" fill="#60A5FA" stroke="#1E293B" stroke-width="2"/>
    </svg>`,

    wohnung: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="24" y="18" width="52" height="66" rx="4" fill="#FDE68A" stroke="#1E293B" stroke-width="3"/>
      <rect x="32" y="26" width="12" height="12" fill="#60A5FA" stroke="#1E293B" stroke-width="2"/>
      <rect x="56" y="26" width="12" height="12" fill="#60A5FA" stroke="#1E293B" stroke-width="2"/>
      <rect x="32" y="44" width="12" height="12" fill="#60A5FA" stroke="#1E293B" stroke-width="2"/>
      <rect x="56" y="44" width="12" height="12" fill="#60A5FA" stroke="#1E293B" stroke-width="2"/>
      <rect x="42" y="64" width="16" height="20" fill="#78350F" stroke="#1E293B" stroke-width="2.5"/>
    </svg>`,

    zimmer: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <polygon points="18,22 50,32 50,74 18,84" fill="#FEF3C7" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="82,22 50,32 50,74 82,84" fill="#FDE68A" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="18,84 50,74 82,84" fill="#D97706" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <rect x="58" y="40" width="14" height="16" fill="#60A5FA" stroke="#1E293B" stroke-width="2"/>
    </svg>`,

    tuer: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="30" y="16" width="40" height="68" rx="3" fill="#B45309" stroke="#1E293B" stroke-width="3"/>
      <rect x="37" y="24" width="26" height="20" rx="2" fill="#D97706" stroke="#1E293B" stroke-width="2"/>
      <rect x="37" y="52" width="26" height="22" rx="2" fill="#D97706" stroke="#1E293B" stroke-width="2"/>
      <circle cx="62" cy="50" r="3.5" fill="#FBBF24" stroke="#1E293B" stroke-width="2"/>
    </svg>`,

    fenster: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="20" width="60" height="60" rx="4" fill="#7DD3FC" stroke="#1E293B" stroke-width="3"/>
      <line x1="50" y1="20" x2="50" y2="80" stroke="#FFFFFF" stroke-width="4"/>
      <line x1="20" y1="50" x2="80" y2="50" stroke="#FFFFFF" stroke-width="4"/>
      <rect x="20" y="20" width="60" height="60" rx="4" fill="none" stroke="#1E293B" stroke-width="3"/>
      <rect x="16" y="78" width="68" height="6" rx="2" fill="#92400E" stroke="#1E293B" stroke-width="2.5"/>
    </svg>`,

    tisch: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="38" width="72" height="10" rx="3" fill="#B45309" stroke="#1E293B" stroke-width="3"/>
      <rect x="22" y="48" width="8" height="32" fill="#78350F" stroke="#1E293B" stroke-width="2.5"/>
      <rect x="70" y="48" width="8" height="32" fill="#78350F" stroke="#1E293B" stroke-width="2.5"/>
      <rect x="30" y="48" width="6" height="24" fill="#92400E" stroke="#1E293B" stroke-width="2"/>
      <rect x="64" y="48" width="6" height="24" fill="#92400E" stroke="#1E293B" stroke-width="2"/>
    </svg>`,

    stuhl: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="30" y="20" width="40" height="28" rx="4" fill="#D97706" stroke="#1E293B" stroke-width="3"/>
      <rect x="28" y="48" width="44" height="10" rx="3" fill="#B45309" stroke="#1E293B" stroke-width="3"/>
      <line x1="34" y1="58" x2="34" y2="82" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>
      <line x1="66" y1="58" x2="66" y2="82" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>
      <line x1="34" y1="70" x2="66" y2="70" stroke="#78350F" stroke-width="3"/>
    </svg>`,

    bett: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="34" width="10" height="44" rx="3" fill="#78350F" stroke="#1E293B" stroke-width="3"/>
      <rect x="76" y="46" width="10" height="32" rx="3" fill="#78350F" stroke="#1E293B" stroke-width="3"/>
      <rect x="24" y="54" width="52" height="16" fill="#60A5FA" stroke="#1E293B" stroke-width="3"/>
      <rect x="26" y="44" width="16" height="10" rx="4" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
    </svg>`,

    schluessel: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="34" cy="40" r="14" fill="#FBBF24" stroke="#1E293B" stroke-width="3"/>
      <circle cx="34" cy="40" r="5" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
      <path d="M44 50 L74 80 L80 74 L74 68 L68 74 L62 68 L68 62 L52 46" fill="#CBD5E1" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
    </svg>`,

    handy: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="30" y="14" width="40" height="72" rx="8" fill="#1E293B" stroke="#0F172A" stroke-width="3"/>
      <rect x="35" y="22" width="30" height="52" rx="3" fill="#38BDF8"/>
      <rect x="40" y="30" width="20" height="10" rx="2" fill="#FFFFFF"/>
      <circle cx="43" cy="50" r="4" fill="#FBBF24"/>
      <circle cx="57" cy="50" r="4" fill="#4ADE80"/>
      <circle cx="50" cy="79" r="3" fill="#94A3B8"/>
    </svg>`,

    tasche: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M36 36 C36 20 64 20 64 36" fill="none" stroke="#78350F" stroke-width="4" stroke-linecap="round"/>
      <rect x="20" y="36" width="60" height="44" rx="8" fill="#EC4899" stroke="#1E293B" stroke-width="3"/>
      <path d="M20 46 L50 56 L80 46" fill="none" stroke="#1E293B" stroke-width="2.5"/>
      <circle cx="50" cy="56" r="4" fill="#FBBF24" stroke="#1E293B" stroke-width="2"/>
    </svg>`,

    buch: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 20 H74 V76 H24 C20 76 20 20 24 20 Z" fill="#2563EB" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <rect x="24" y="68" width="50" height="12" rx="4" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
      <rect x="34" y="30" width="30" height="16" rx="2" fill="#FEF3C7" stroke="#1E293B" stroke-width="2"/>
      <line x1="28" y1="74" x2="68" y2="74" stroke="#94A3B8" stroke-width="2"/>
    </svg>`,

    geld: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="16" y="32" width="60" height="36" rx="4" fill="#22C55E" stroke="#1E293B" stroke-width="3"/>
      <circle cx="46" cy="50" r="10" fill="#86EFAC" stroke="#1E293B" stroke-width="2"/>
      <circle cx="72" cy="64" r="14" fill="#FBBF24" stroke="#1E293B" stroke-width="3"/>
      <text x="72" y="69" text-anchor="middle" font-size="14" font-weight="bold" fill="#1E293B">€</text>
    </svg>`,

    zeit: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="28" y="16" width="44" height="6" rx="2" fill="#78350F" stroke="#1E293B" stroke-width="2.5"/>
      <rect x="28" y="78" width="44" height="6" rx="2" fill="#78350F" stroke="#1E293B" stroke-width="2.5"/>
      <path d="M32 22 L68 22 L54 50 L68 78 L32 78 L46 50 Z" fill="#E0F2FE" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="36,76 64,76 50,58" fill="#F59E0B"/>
      <polygon points="38,26 62,26 50,42" fill="#F59E0B"/>
    </svg>`,

    tag: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="20" fill="#FBBF24" stroke="#1E293B" stroke-width="3"/>
      <line x1="50" y1="14" x2="50" y2="24" stroke="#F59E0B" stroke-width="4" stroke-linecap="round"/>
      <line x1="50" y1="76" x2="50" y2="86" stroke="#F59E0B" stroke-width="4" stroke-linecap="round"/>
      <line x1="14" y1="50" x2="24" y2="50" stroke="#F59E0B" stroke-width="4" stroke-linecap="round"/>
      <line x1="76" y1="50" x2="86" y2="50" stroke="#F59E0B" stroke-width="4" stroke-linecap="round"/>
      <line x1="25" y1="25" x2="32" y2="32" stroke="#F59E0B" stroke-width="4" stroke-linecap="round"/>
      <line x1="68" y1="68" x2="75" y2="75" stroke="#F59E0B" stroke-width="4" stroke-linecap="round"/>
      <line x1="75" y1="25" x2="68" y2="32" stroke="#F59E0B" stroke-width="4" stroke-linecap="round"/>
      <line x1="32" y1="68" x2="25" y2="75" stroke="#F59E0B" stroke-width="4" stroke-linecap="round"/>
    </svg>`,

    nacht: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="34" fill="#1E293B" stroke="#0F172A" stroke-width="3"/>
      <path d="M56 26 C40 28 34 44 40 58 C46 70 62 72 70 62 C58 64 48 54 48 42 C48 34 52 29 56 26 Z" fill="#FDE047"/>
      <circle cx="68" cy="34" r="3" fill="#FFFFFF"/>
      <circle cx="32" cy="36" r="2" fill="#FFFFFF"/>
      <circle cx="66" cy="48" r="2" fill="#FFFFFF"/>
    </svg>`,

    woche: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="18" y="24" width="64" height="58" rx="6" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
      <rect x="18" y="24" width="64" height="16" rx="6" fill="#EF4444" stroke="#1E293B" stroke-width="3"/>
      <rect x="26" y="48" width="48" height="10" rx="2" fill="#BFDBFE" stroke="#2563EB" stroke-width="2"/>
      <circle cx="34" cy="20" r="3" fill="#475569"/>
      <circle cx="66" cy="20" r="3" fill="#475569"/>
      <line x1="28" y1="68" x2="72" y2="68" stroke="#CBD5E1" stroke-width="3" stroke-linecap="round"/>
    </svg>`,

    monat: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="18" y="24" width="64" height="58" rx="6" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
      <rect x="18" y="24" width="64" height="16" rx="6" fill="#2563EB" stroke="#1E293B" stroke-width="3"/>
      <text x="50" y="68" text-anchor="middle" font-size="24" font-weight="bold" fill="#1E293B">30</text>
      <circle cx="34" cy="20" r="3" fill="#475569"/>
      <circle cx="66" cy="20" r="3" fill="#475569"/>
    </svg>`,

    jahr: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="32" fill="#FEF3C7" stroke="#1E293B" stroke-width="3"/>
      <path d="M50 18 A32 32 0 0 1 82 50 L50 50 Z" fill="#4ADE80" stroke="#1E293B" stroke-width="2"/>
      <path d="M82 50 A32 32 0 0 1 50 82 L50 50 Z" fill="#FBBF24" stroke="#1E293B" stroke-width="2"/>
      <path d="M50 82 A32 32 0 0 1 18 50 L50 50 Z" fill="#F97316" stroke="#1E293B" stroke-width="2"/>
      <path d="M18 50 A32 32 0 0 1 50 18 L50 50 Z" fill="#60A5FA" stroke="#1E293B" stroke-width="2"/>
      <circle cx="50" cy="50" r="10" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
    </svg>`,

    uhr: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="32" fill="#FFFFFF" stroke="#1E293B" stroke-width="3.5"/>
      <circle cx="50" cy="50" r="26" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
      <line x1="50" y1="50" x2="50" y2="30" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="50" y1="50" x2="66" y2="56" stroke="#EF4444" stroke-width="3" stroke-linecap="round"/>
      <circle cx="50" cy="50" r="4" fill="#1E293B"/>
    </svg>`,

    wetter: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="38" cy="38" r="14" fill="#FBBF24" stroke="#1E293B" stroke-width="2.5"/>
      <path d="M34 62 H70 C78 62 82 54 78 48 C75 43 68 42 64 44 C62 35 50 32 42 38 C35 42 34 50 34 52 C28 52 26 62 34 62 Z" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
      <line x1="40" y1="70" x2="36" y2="80" stroke="#38BDF8" stroke-width="3" stroke-linecap="round"/>
      <line x1="54" y1="70" x2="50" y2="80" stroke="#38BDF8" stroke-width="3" stroke-linecap="round"/>
      <line x1="68" y1="70" x2="64" y2="80" stroke="#38BDF8" stroke-width="3" stroke-linecap="round"/>
    </svg>`,

    strasse: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <polygon points="36,22 64,22 86,84 14,84" fill="#475569" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <line x1="50" y1="28" x2="50" y2="38" stroke="#FBBF24" stroke-width="4" stroke-linecap="round"/>
      <line x1="50" y1="48" x2="50" y2="60" stroke="#FBBF24" stroke-width="4" stroke-linecap="round"/>
      <line x1="50" y1="70" x2="50" y2="80" stroke="#FBBF24" stroke-width="4" stroke-linecap="round"/>
    </svg>`,

    stadt: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="16" y="42" width="22" height="40" fill="#94A3B8" stroke="#1E293B" stroke-width="3"/>
      <rect x="38" y="22" width="26" height="60" fill="#3B82F6" stroke="#1E293B" stroke-width="3"/>
      <rect x="64" y="34" width="20" height="48" fill="#64748B" stroke="#1E293B" stroke-width="3"/>
      <rect x="44" y="30" width="6" height="6" fill="#FEF08A"/>
      <rect x="54" y="30" width="6" height="6" fill="#FEF08A"/>
      <rect x="44" y="44" width="6" height="6" fill="#FEF08A"/>
      <rect x="54" y="44" width="6" height="6" fill="#FEF08A"/>
      <rect x="22" y="50" width="5" height="5" fill="#FEF08A"/>
      <rect x="70" y="44" width="5" height="5" fill="#FEF08A"/>
    </svg>`,

    auto: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 50 L34 32 H66 L76 50 Z" fill="#60A5FA" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <rect x="14" y="50" width="72" height="20" rx="6" fill="#EF4444" stroke="#1E293B" stroke-width="3"/>
      <circle cx="30" cy="70" r="9" fill="#1E293B"/>
      <circle cx="30" cy="70" r="4" fill="#CBD5E1"/>
      <circle cx="70" cy="70" r="9" fill="#1E293B"/>
      <circle cx="70" cy="70" r="4" fill="#CBD5E1"/>
    </svg>`,

    zug: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="24" y="18" width="52" height="54" rx="10" fill="#2563EB" stroke="#1E293B" stroke-width="3"/>
      <rect x="30" y="26" width="40" height="20" rx="4" fill="#BAE6FD" stroke="#1E293B" stroke-width="2.5"/>
      <circle cx="34" cy="60" r="4" fill="#FDE047"/>
      <circle cx="66" cy="60" r="4" fill="#FDE047"/>
      <line x1="32" y1="72" x2="22" y2="86" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>
      <line x1="68" y1="72" x2="78" y2="86" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>
    </svg>`,

    bus: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="16" y="26" width="68" height="44" rx="8" fill="#FBBF24" stroke="#1E293B" stroke-width="3"/>
      <rect x="22" y="34" width="16" height="16" rx="2" fill="#BAE6FD" stroke="#1E293B" stroke-width="2"/>
      <rect x="42" y="34" width="16" height="16" rx="2" fill="#BAE6FD" stroke="#1E293B" stroke-width="2"/>
      <rect x="62" y="34" width="16" height="16" rx="2" fill="#BAE6FD" stroke="#1E293B" stroke-width="2"/>
      <circle cx="32" cy="72" r="8" fill="#1E293B"/>
      <circle cx="32" cy="72" r="3.5" fill="#CBD5E1"/>
      <circle cx="68" cy="72" r="8" fill="#1E293B"/>
      <circle cx="68" cy="72" r="3.5" fill="#CBD5E1"/>
    </svg>`,

    arbeit: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M38 34 V24 H62 V34" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linejoin="round"/>
      <rect x="16" y="34" width="68" height="46" rx="6" fill="#92400E" stroke="#1E293B" stroke-width="3"/>
      <path d="M16 48 L50 56 L84 48" fill="none" stroke="#1E293B" stroke-width="2.5"/>
      <rect x="44" y="50" width="12" height="10" rx="2" fill="#FBBF24" stroke="#1E293B" stroke-width="2"/>
    </svg>`,

    schule: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <polygon points="16,44 50,22 84,44" fill="#DC2626" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <rect x="22" y="44" width="56" height="38" fill="#FEF3C7" stroke="#1E293B" stroke-width="3"/>
      <circle cx="50" cy="36" r="5" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>
      <rect x="42" y="60" width="16" height="22" fill="#78350F" stroke="#1E293B" stroke-width="2.5"/>
      <rect x="28" y="52" width="10" height="10" fill="#60A5FA" stroke="#1E293B" stroke-width="2"/>
      <rect x="62" y="52" width="10" height="10" fill="#60A5FA" stroke="#1E293B" stroke-width="2"/>
    </svg>`,

    problem: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <polygon points="50,16 86,80 14,80" fill="#FBBF24" stroke="#1E293B" stroke-width="3.5" stroke-linejoin="round"/>
      <line x1="50" y1="38" x2="50" y2="58" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>
      <circle cx="50" cy="69" r="3.5" fill="#1E293B"/>
    </svg>`,

    frage: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="48" r="30" fill="#EC4899" stroke="#1E293B" stroke-width="3"/>
      <path d="M40 38 C40 30 60 30 60 40 C60 46 50 48 50 55" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>
      <circle cx="50" cy="65" r="3.5" fill="#FFFFFF"/>
    </svg>`,

    antwort: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 24 H80 V64 H44 L26 78 V64 H20 Z" fill="#22C55E" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <path d="M36 44 L46 54 L66 34" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  };

  const KEYWORD_SVGS = [
    {
      keys: ['food', 'eat', 'meal', 'fruit', 'rice', 'noodle', 'cake', 'meat', 'ăn', 'bánh', 'cơm', 'thịt', 'trái', 'quả'],
      svg: ICONS.essen
    },
    {
      keys: ['drink', 'water', 'coffee', 'tea', 'milk', 'juice', 'beer', 'wine', 'nước', 'uống', 'trà', 'cà phê', 'sữa'],
      svg: ICONS.wasser
    },
    {
      keys: ['animal', 'dog', 'cat', 'bird', 'fish', 'pet', 'cow', 'chó', 'mèo', 'chim', 'cá', 'động vật', 'thú'],
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="36" r="8" fill="#F59E0B" stroke="#1E293B" stroke-width="2.5"/>
        <circle cx="50" cy="28" r="8" fill="#F59E0B" stroke="#1E293B" stroke-width="2.5"/>
        <circle cx="68" cy="36" r="8" fill="#F59E0B" stroke="#1E293B" stroke-width="2.5"/>
        <path d="M30 62 C30 46 70 46 70 62 C70 76 30 76 30 62 Z" fill="#F59E0B" stroke="#1E293B" stroke-width="3"/>
      </svg>`
    },
    {
      keys: ['tech', 'phone', 'computer', 'laptop', 'app', 'code', 'screen', 'điện thoại', 'máy tính', 'công nghệ'],
      svg: ICONS.handy
    },
    {
      keys: ['home', 'house', 'room', 'bed', 'chair', 'table', 'door', 'window', 'nhà', 'phòng', 'giường', 'bàn', 'ghế', 'cửa'],
      svg: ICONS.haus
    },
    {
      keys: ['car', 'bus', 'train', 'bike', 'plane', 'road', 'street', 'transport', 'xe', 'tàu', 'máy bay', 'đường'],
      svg: ICONS.auto
    },
    {
      keys: ['time', 'clock', 'day', 'night', 'week', 'month', 'year', 'hour', 'giờ', 'ngày', 'đêm', 'tuần', 'tháng', 'năm'],
      svg: ICONS.uhr
    },
    {
      keys: ['sun', 'moon', 'tree', 'flower', 'rain', 'weather', 'sky', 'nature', 'cây', 'hoa', 'trời', 'mưa', 'nắng'],
      svg: ICONS.wetter
    },
    {
      keys: ['person', 'man', 'woman', 'child', 'friend', 'family', 'people', 'người', 'bạn', 'gia đình', 'trẻ'],
      svg: ICONS.mensch
    },
    {
      keys: ['work', 'job', 'school', 'book', 'study', 'money', 'office', 'công việc', 'trường', 'sách', 'học', 'tiền'],
      svg: ICONS.buch
    }
  ];

  function getWordSvg(iconKey, english, vietnamese) {
    if (iconKey && ICONS[iconKey]) {
      return ICONS[iconKey];
    }
    const text = `${iconKey || ''} ${english || ''} ${vietnamese || ''}`.toLowerCase();
    for (const entry of KEYWORD_SVGS) {
      if (entry.keys.some((k) => text.includes(k))) {
        return entry.svg;
      }
    }
    const labelSource = (english || vietnamese || iconKey || '?').trim();
    const letter = (labelSource[0] || '?').toUpperCase().replace(/[^A-Z0-9ÄÖÜ]/g, '?');
    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <polygon points="50,16 82,34 82,66 50,84 18,66 18,34" fill="#6366F1" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <text x="50" y="61" text-anchor="middle" font-size="34" font-weight="bold" fill="#FFFFFF" font-family="system-ui, sans-serif">${letter}</text>
    </svg>`;
  }

  window.GERMAN_ICONS = {
    ICONS,
    getWordSvg
  };
  window.getWordSvg = getWordSvg;
})();
