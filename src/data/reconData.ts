export type ServiceName =
  | 'AC repair & diagnostics'
  | 'Heating repair & service'
  | 'Electrical diagnostics'
  | 'Breaker & circuit troubleshooting'
  | 'New system estimate'
  | 'Maintenance & tune-up';

export type SymptomKey =
  | 'cooling'
  | 'nostart'
  | 'airflow'
  | 'breaker'
  | 'noise'
  | 'thermostat';

export interface SymptomInfo {
  key: SymptomKey;
  label: string;
  title: string;
  service: ServiceName;
  detail: string;
  checks: string[];
  note: string;
}

export const SYMPTOMS: SymptomInfo[] = [
  {
    key: 'cooling',
    label: 'AC not cooling',
    title: 'Scan: AC not cooling',
    service: 'AC repair & diagnostics',
    detail: 'AC is running but not cooling the house.',
    checks: [
      'Airflow and filter restriction',
      'Coil condition, inside and out',
      'Refrigerant circuit pressures',
      'Capacitor, contactor, and compressor draw',
    ],
    note: 'If the outdoor unit is iced over, switch the system off and mention it when you book.',
  },
  {
    key: 'nostart',
    label: "System won't start",
    title: "Scan: system won't start",
    service: 'AC repair & diagnostics',
    detail: 'System will not start at all.',
    checks: [
      'Power at the disconnect and breaker',
      'Thermostat signal and control board',
      'Capacitor and starting components',
      'Safety switches and float switch',
    ],
    note: 'Check the breaker panel once. If it trips again, leave it off and book a diagnosis.',
  },
  {
    key: 'airflow',
    label: 'Weak airflow',
    title: 'Scan: weak airflow',
    service: 'AC repair & diagnostics',
    detail: 'Airflow from the vents feels weak.',
    checks: [
      'Filter and return-air restriction',
      'Blower motor performance',
      'Duct leakage or crushed runs',
      'Coil icing restricting the airstream',
    ],
    note: 'Weak airflow makes the whole system work harder. It is worth catching early.',
  },
  {
    key: 'breaker',
    label: 'Breaker keeps tripping',
    title: 'Scan: breaker keeps tripping',
    service: 'Electrical diagnostics',
    detail: 'Breaker keeps tripping when the system runs.',
    checks: [
      'Circuit load and breaker condition',
      'Compressor and motor current draw',
      'Loose or heat-damaged connections',
      'Ground faults and short circuits',
    ],
    note: 'Do not keep resetting a tripping breaker. Leave it off until it has been tested.',
  },
  {
    key: 'noise',
    label: 'Strange noise',
    title: 'Scan: strange noise',
    service: 'AC repair & diagnostics',
    detail: 'System is making a strange noise.',
    checks: [
      'Fan motor bearings and blade balance',
      'Loose panels, mounts, and hardware',
      'Compressor operation and mounting',
      'Debris in the outdoor unit',
    ],
    note: 'Grinding, screeching, or banging means switch it off and book. Running it can turn a small fault into a big one.',
  },
  {
    key: 'thermostat',
    label: 'Thermostat blank',
    title: 'Scan: thermostat blank',
    service: 'Electrical diagnostics',
    detail: 'Thermostat screen is blank.',
    checks: [
      'Low-voltage power to the thermostat',
      'Transformer and control board output',
      'Tripped float switch cutting power',
      'Wiring faults between units',
    ],
    note: 'A blank thermostat is often a power or safety-switch issue, not a dead thermostat.',
  },
];

export const PROBLEMS: Array<{
  title: string;
  description: string;
  service: ServiceName;
  detail: string;
}> = [
  {
    title: 'House will not cool down',
    description:
      'We check airflow, coils, refrigerant circuit, and the electrical components that start and run the compressor.',
    service: 'AC repair & diagnostics',
    detail: 'House will not cool down.',
  },
  {
    title: 'Breaker trips when the AC runs',
    description:
      'That points to an electrical fault, a failing motor, or a compressor drawing too much current. It needs testing, not repeated resets.',
    service: 'Electrical diagnostics',
    detail: 'Breaker trips when the AC runs.',
  },
  {
    title: 'Some rooms hot, others fine',
    description:
      'Uneven temperatures usually trace back to airflow, ductwork, or system sizing. We measure before we recommend.',
    service: 'AC repair & diagnostics',
    detail: 'Some rooms are hot while others are fine.',
  },
  {
    title: 'System is old and repairs keep coming',
    description:
      'We will tell you plainly where the system stands so you can weigh repair against replacement with real information.',
    service: 'New system estimate',
    detail: 'Older system, repairs keep coming. Want an honest assessment.',
  },
];

export const SERVICES_LIST: Array<{
  icon: 'snowflake' | 'flame' | 'bolt' | 'panel' | 'house' | 'wrench';
  title: string;
  description: string;
  service: ServiceName;
}> = [
  {
    icon: 'snowflake',
    title: 'AC repair & diagnostics',
    description:
      'Not cooling, short cycling, icing up, or dead entirely. Systematic testing of the refrigerant circuit, airflow, and controls to find the actual fault.',
    service: 'AC repair & diagnostics',
  },
  {
    icon: 'flame',
    title: 'Heating repair & service',
    description:
      'Heat pump and furnace problems diagnosed and repaired, from ignition and control faults to airflow and safety checks.',
    service: 'Heating repair & service',
  },
  {
    icon: 'bolt',
    title: 'Electrical diagnostics',
    description:
      'Tripping breakers, dead circuits, flickering lights, and faults that show up when the AC kicks on. Tested and traced to the source.',
    service: 'Electrical diagnostics',
  },
  {
    icon: 'panel',
    title: 'Breaker & circuit troubleshooting',
    description:
      'Panels, breakers, and circuits checked for overloads, loose connections, and failing components before they become bigger problems.',
    service: 'Breaker & circuit troubleshooting',
  },
  {
    icon: 'house',
    title: 'New system estimates',
    description:
      'When replacement makes more sense than another repair, get options sized for your home and explained in plain language.',
    service: 'New system estimate',
  },
  {
    icon: 'wrench',
    title: 'Maintenance & tune-ups',
    description:
      'Seasonal checks of coils, electrical connections, capacitors, and airflow to catch small issues before a Queen Creek summer finds them.',
    service: 'Maintenance & tune-up',
  },
];

export const SERVICE_CHIPS: Array<{label: string; service: ServiceName}> = [
  {label: 'AC repair & diagnostics', service: 'AC repair & diagnostics'},
  {label: 'Heating repair', service: 'Heating repair & service'},
  {label: 'Electrical diagnostics', service: 'Electrical diagnostics'},
  {label: 'Breaker & circuit', service: 'Breaker & circuit troubleshooting'},
  {label: 'New system estimate', service: 'New system estimate'},
  {label: 'Maintenance & tune-up', service: 'Maintenance & tune-up'},
];

export const FAQS: Array<{question: string; answer: string}> = [
  {
    question: 'What areas do you serve?',
    answer:
      'Recon Air Systems is based at 26220 S 201st St in Queen Creek, Arizona, and serves Queen Creek homeowners. Call or text 480-444-6535 to confirm service for your address.',
  },
  {
    question: 'Do you handle both air conditioning and electrical work?',
    answer:
      'Yes. Recon Air & Electrical covers cooling, heating, and electrical diagnostics, so a fault that sits between the two trades still gets found and fixed by one company.',
  },
  {
    question: 'My breaker keeps tripping when the AC runs. Should I keep resetting it?',
    answer:
      'No. A breaker that trips repeatedly is reporting a fault, such as an overloaded circuit, a failing motor, or a compressor problem. Leave it off and have it tested. Repeated resets can damage equipment and wiring.',
  },
  {
    question: 'How do I book?',
    answer:
      'Call or text 480-444-6535, or use the booking form above. The form prepares a text with your name, number, and the problem described, ready to send from your own phone.',
  },
  {
    question: 'What should I check before calling?',
    answer:
      'Confirm the thermostat is set to cool and below room temperature, check that the air filter is not clogged, and look at the breaker panel for a tripped breaker. If the outdoor unit is iced over, turn the system off and mention it when you book.',
  },
];

export function copyTextToClipboard(text: string): Promise<void> {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
  }
  return fallbackCopy(text);
}

function fallbackCopy(text: string): Promise<void> {
  return new Promise((resolve) => {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch {
      // ignore fallback copy errors
    }
    ta.remove();
    resolve();
  });
}
