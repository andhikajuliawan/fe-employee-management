import { Employee } from './employee.model';

export const EMPLOYEE_GROUPS = [
  'Engineering',
  'Finance',
  'Human Resources',
  'Marketing',
  'Sales',
  'Operations',
  'Legal',
  'Procurement',
  'IT Support',
  'Customer Service',
] as const;

const FIRST_NAMES = [
  'Andi',
  'Budi',
  'Citra',
  'Dewi',
  'Eko',
  'Fitri',
  'Gilang',
  'Hesti',
  'Indra',
  'Joko',
  'Kartika',
  'Lukman',
];

const LAST_NAMES = [
  'Santoso',
  'Wijaya',
  'Pratama',
  'Sari',
  'Hidayat',
  'Nugroho',
  'Lestari',
  'Saputra',
  'Maulana',
  'Putri',
];

const DESCRIPTIONS = [
  'Karyawan tetap dengan performa baik.',
  'Bergabung sejak beberapa tahun lalu.',
  'Aktif dalam kegiatan tim.',
  'Bertanggung jawab pada proyek internal.',
];

export function generateEmployees(count = 120): Employee[] {
  return Array.from({ length: count }, (_, i) => {
    const firstName = FIRST_NAMES[i % FIRST_NAMES.length];
    const lastName = LAST_NAMES[i % LAST_NAMES.length];
    const username = `${firstName}.${lastName}${i + 1}`.toLowerCase();
    const year = 1985 + (i % 20);
    const month = String((i % 12) + 1).padStart(2, '0');
    const day = String((i % 28) + 1).padStart(2, '0');

    return {
      id: String(crypto.randomUUID()),
      username,
      firstName,
      lastName,
      email: `${username}@example.com`,
      birthDate: `${year}-${month}-${day}`,
      basicSalary: 4_500_000 + (i % 25) * 500_000,
      status: i % 6 === 0 ? 'Inactive' : 'Active',
      group: EMPLOYEE_GROUPS[i % EMPLOYEE_GROUPS.length],
      description: DESCRIPTIONS[i % DESCRIPTIONS.length],
    };
  });
}
