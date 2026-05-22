export const mockChallenges = [
  {
    id: "c1",
    title: "إنشاء Class باسم Student",
    difficulty: "سهل",
    points: 20,
    concept: "Class",
    problem: "قم بكتابة قالب (Class) فارغ يمثل طالبا واسمه Student.",
    starterCode:
      "#include <iostream>\nusing namespace std;\n\n// اكتب الكود هنا\n\nint main() {\n    return 0;\n}",
    expectedKeywords: ["class", "Student", "{", "}"],
  },
  {
    id: "c2",
    title: "إنشاء Object من Class",
    difficulty: "سهل",
    points: 20,
    concept: "Object",
    problem:
      "باستخدام الـ Class المسمى Rectangle، قم بإنشاء Object في دالة main باسم rect.",
    starterCode:
      "#include <iostream>\nusing namespace std;\n\nclass Rectangle { };\n\nint main() {\n    // اكتب الكود هنا\n    return 0;\n}",
    expectedKeywords: ["Rectangle", "rect", ";"],
  },
  {
    id: "c3",
    title: "استخدام private attributes",
    difficulty: "متوسط",
    points: 35,
    concept: "Encapsulation / Private",
    problem:
      "أنشئ كلاس Account يحتوي على متغير balance من نوع double بحيث يكون مخفياً (private).",
    starterCode:
      "#include <iostream>\nusing namespace std;\n\n// اكتب الكود هنا\n\nint main() {\n    return 0;\n}",
    expectedKeywords: ["class", "Account", "private", "double", "balance"],
  },
];
