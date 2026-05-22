export const mockUsers = [
  {
    id: "1",
    email: "student@test.com",
    password: "123456",
    name: "أحمد علي (طالب)",
    role: "student" as const,
  },
  {
    id: "2",
    email: "admin@test.com",
    password: "123456",
    name: "مدير النظام (مسؤول)",
    role: "admin" as const,
  },
  {
    id: "3",
    email: "teacher@test.com",
    password: "123456",
    name: "د. هاني (أستاذ المادة)",
    role: "admin" as const,
  }
];
