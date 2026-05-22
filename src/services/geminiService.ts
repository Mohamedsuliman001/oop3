const callServerGemini = async (prompt: string): Promise<string | null> => {
  try {
    const response = await fetch("/api/gemini/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      console.error("Gemini server error:", errorData.error);
      return null;
    }
    
    const data = await response.json();
    return data.text;
  } catch (error) {
    console.error("Fetch error:", error);
    return null;
  }
};

// Simulated delay for fallbacks
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const generateLessonExplanation = async (
  lessonTitle: string,
  lessonDescription: string,
): Promise<string> => {
  const prompt = `أنت مساعد تعليمي خبير في البرمجة الكائنية C++. اشرح الدرس التالي للطلاب المبتدئين في الجامعة بلغة عربية أكاديمية مبسطة وبطريقة مشجعة.
      عنوان الدرس: ${lessonTitle}
      وصف الدرس: ${lessonDescription}
      الإجابة يجب أن تكون منسقة باستخدام Markdown وتتضمن أمثلة بسيطة إن لزم الأمر.`;

  const result = await callServerGemini(prompt);

  if (!result) {
    await delay(1500);
    return `**هذا رد تجريبي:**\nعزيزي الطالب، هذا الشرح عن **${lessonTitle}** تم توليده كعينة لأن مفتاح Gemini غير متوفر.\nفي البرمجة الكائنية، نركز على تمثيل الأشياء الواقعية باستخدام الكائنات.\n\n### مفاهيم أساسية:\n- **دوال (Methods)**: الأفعال التي يمكن للكائن القيام بها.\n- **خصائص (Attributes)**: البيانات التي يمتلكها الكائن.`;
  }

  return result;
};

export const generateCodeExample = async (
  topic: string,
  difficulty: string = "بسيط",
): Promise<{ code: string; explanation: string }> => {
  const prompt = `أنت أستاذ جامعي لتعليم C++. اكتب مثال كود C++ عن موضوع "${topic}" بمستوى صعوبة "${difficulty}".
      أريد الإجابة بتنسيق JSON حصراً:
      {
        "code": "الكود هنا كستريج",
        "explanation": "شرح الكود باللغة العربية"
      }
      تأكد أن الـ JSON صحيح وقابل للتحليل (parsable) ولا تضف أية كلمات أخرى خارج نطاق الـ JSON.`;

  const result = await callServerGemini(prompt);

  if (!result) {
    await delay(1500);
    return {
      code: [
        "#include <iostream>",
        "using namespace std;",
        "",
        "class Example {",
        "public:",
        "    void display() {",
        '        cout << "هذا مثال تجريبي لموضوع: ' + topic + '" << endl;',
        "    }",
        "};",
        "",
        "int main() {",
        "    Example obj;",
        "    obj.display();",
        "    return 0;",
        "}",
      ].join("\n"),
      explanation:
        "هذا مجرد كود تجريبي لأن مفتاح API غير متوفر. يوضح الكود كيفية إنشاء كلاس بسيط.",
    };
  }

  try {
    let text = result;
    if (text.includes("```json")) {
      text = text.replace(/```json/g, "").replace(/```/g, "");
    }
    return JSON.parse(text);
  } catch (error) {
    console.error("JSON parse error:", error);
    return {
      code: "// Error generating code",
      explanation: "حدث خطأ أثناء معالجة استجابة المساعد الذكي.",
    };
  }
};

export const generatePracticeQuestions = async (
  topic: string,
  difficulty: string,
  type: string,
  count: number,
) => {
  const prompt = `قم بإنشاء ${count} أسئلة عن موضوع "${topic}" في C++ مستوى الصعوبة: "${difficulty}"، نوع الأسئلة: "${type}".
       الإجابة يجب أن تكون بصيغة JSON Array فقط، كل عنصر يحتوي على:
       {
         "question": "نص السؤال",
         "answer": "الإجابة الصحيحة",
         "options": ["خيار 1", "خيار 2", "خيار 3", "خيار 4"] // فقط إذا كان النوع 'اختيار من متعدد'
       }`;

  const result = await callServerGemini(prompt);

  if (!result) {
    await delay(1500);
    return Array.from({ length: count }).map((_, i) => ({
      question: `سؤال تجريبي رقم ${i + 1} عن ${topic} بصعوبة ${difficulty} ونوع ${type}`,
      answer: `الإجابة النموذجية للسؤال التجريبي رقم ${i + 1}`,
      options:
        type === "اختيار من متعدد"
          ? ["خيار ١", "خيار ٢", "خيار ٣", "خيار ٤"]
          : undefined,
    }));
  }

  try {
    let text = result;
    if (text.includes("```json")) {
      text = text.replace(/```json/g, "").replace(/```/g, "");
    }
    return JSON.parse(text);
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const generateChallengeFeedback = async (
  challengeDesc: string,
  submittedCode: string,
) => {
  const prompt = `أنت مصحح برمجي لتحديات C++.
      وصف التحدي: ${challengeDesc}
      كود الطالب: ${submittedCode}
      
      هل الكود صحيح ويحل المشكلة؟ حدد الأخطاء (إن وجدت) وقدم نصائح للتحسين.
      لا تعطِ الحل النهائي مباشرة.
      يجب أن تكون الإجابة بصيغة JSON:
      {
        "isCorrect": true/false, // بناءً على الكود
        "feedback": "الشرح والأخطاء باللغة العربية",
        "improvement": "نصائح التحسين"
      }`;

  const result = await callServerGemini(prompt);

  if (!result) {
    await delay(1500);
    return {
      isCorrect: submittedCode.includes("class"), // simple mock check
      feedback:
        "هذه تغذية راجعة تجريبية. تأكد من استخدام الكلمات المحجوزة بشكل صحيح.",
      improvement: "حاول تنظيم الكود وتقسيمه إلى دوال.",
    };
  }

  try {
    let text = result;
    if (text.includes("```json")) {
      text = text.replace(/```json/g, "").replace(/```/g, "");
    }
    return JSON.parse(text);
  } catch (err) {
    console.error(err);
    return {
      isCorrect: false,
      feedback: "تعذر الاتصال بالمصحح الذكي",
      improvement: "",
    };
  }
};

export const analyzeStudentCode = async (
  studentCode: string,
): Promise<any | null> => {
  const prompt = `You are a backend API for an OOP learning platform. Your job is to analyze the student's C++ / Java code and return a structured JSON response. 

Since this is for a frontend-only demonstration, your response MUST be only a clean JSON object, without any markdown formatting, without backticks (\`\`\`json), and without any introductory text.

Analyze the student code based on three aspects:
1. Plagiarism Detection (compare with a hypothetical peer database).
2. Code Review & Feedback (OOP concepts, bugs, improvements).
3. Student Performance Insights.

Here is the student's code to analyze:
${studentCode}

Expected JSON Output Format:
{
  "plagiarism": {
    "isPlagiarized": boolean,
    "similarityPercentage": number,
    "copiedFrom": "string",
    "details": "string"
  },
  "codeReview": {
    "score": number,
    "status": "string",
    "detectedBugs": "string",
    "oopConceptsMastered": ["string"],
    "oopConceptsMissing": ["string"]
  },
  "performanceInsights": {
    "completionTimeStatus": "string",
    "recommendationForTeacher": "string"
  }
}`;

  const result = await callServerGemini(prompt);

  if (!result) {
    return {
      plagiarism: {
        isPlagiarized: false,
        similarityPercentage: 0,
        copiedFrom: "None",
        details: "لم يتم العثور على تشابه (بيانات تجريبية)",
      },
      codeReview: {
        score: 85,
        status: "Good",
        detectedBugs: "None",
        oopConceptsMastered: ["Encapsulation", "Inheritance"],
        oopConceptsMissing: ["Polymorphism"],
      },
      performanceInsights: {
        completionTimeStatus: "Average",
        recommendationForTeacher: "الطالب مستواه جيد جداً (بيانات تجريبية)",
      },
    };
  }

  try {
    let text = result;
    if (text.includes("```json")) {
      text = text.replace(/```json/g, "").replace(/```/g, "");
    }
    return JSON.parse(text);
  } catch (error) {
    console.error("JSON parse error:", error);
    return null;
  }
};

export const analyzeStudentPerformance = async (
  completedLessons: { id: string; title: string }[],
  incompleteLessons: { id: string; title: string }[],
  solvedChallenges: { id: string; title: string }[],
  points: number
): Promise<any | null> => {
  const prompt = `أنت موجه أكاديمي ذكي متخصص في تدريس البرمجة الكائنية (OOP) بلغة C++. قم بتحليل تقدم الطالب التالي وصياغة تقرير أداء متكامل باللغة العربية.
  
بيانات تقدم الطالب:
- الدروس المنجزة: ${completedLessons.map(l => l.title).join(", ") || "لا يوجد بعد"}
- الدروس غير المنجزة: ${incompleteLessons.map(l => l.title).join(", ") || "لا يوجد (أتم كل الدروس!)"}
- التحديات البرمجية المحلولة: ${solvedChallenges.map(c => c.title).join(", ") || "لا يوجد بعد"}
- نقاط الطالب الحالية: ${points} نقطة

أريد الإجابة بتنسيق JSON حصراً ودون أي علامات مقتبسة (مثل \`\`\`json) أو مقدمات، بالهيكل التالي:
{
  "strengths": ["نقاط القوة 1", "نقاط القوة 2"],
  "weaknesses": ["نقاط الضعف 1", "نقاط الضعف 2"],
  "recommendations": [
    {
      "lessonId": "معرف الدرس الموصى به من القائمة غير المنجزة إن وجد، وإلا فارغ",
      "lessonTitle": "عنوان الدرس المستهدف",
      "reason": "لماذا ننصح بهذا الدرس تحديداً وكيف سيساعد الطالب"
    }
  ],
  "generalAdvice": "نصائح عامة ومحفزة للطالب لتطوير مهاراته الكودية والمنطقية"
}`;

  const result = await callServerGemini(prompt);

  if (!result) {
    return {
      strengths: [
        "لديك فهم أولي جيد للمفاهيم الأساسية للبرمجة الكائنية.",
        "القدرة على كسب النقاط والمثابرة في حل التحديات التمهيدية."
      ],
      weaknesses: [
        "قد تحتاج إلى تعزيز معرفتك بمبادئ التغليف (Encapsulation) بالتفصيل.",
        "التعامل مع محددات الوصول يحتاج ممارسة عملية أكثر."
      ],
      recommendations: incompleteLessons.slice(0, 2).map(l => ({
        lessonId: l.id,
        lessonTitle: l.title,
        reason: "هذا الدرس سيوضح لك بالتفصيل العوامل الأساسية التي تحتاج لتقويتها في هذه المرحلة وإكمال مسارك بثقة."
      })),
      generalAdvice: "السر في احتراف البرمجة الكائنية هو التدريب اليومي ومحاولة كتابة الأكواد بنفسك بدلاً من الاكتفاء بالقراءة. استمر في المحاولة ونحن بجانبك!"
    };
  }

  try {
    let text = result;
    if (text.includes("```json")) {
      text = text.replace(/```json/g, "").replace(/```/g, "");
    }
    return JSON.parse(text);
  } catch (error) {
    console.error("Overall analysis JSON parse error:", error);
    return null;
  }
};

export const chatWithGemini = async (
  messages: { role: "user" | "model"; text: string }[],
) => {
  const historyText = messages
    .map((m) => (m.role === "user" ? "الطالب" : "المعلم") + ": " + m.text)
    .join("\n");

  const prompt = `أنت مساعد تعليمي خبير في البرمجة الكائنية C++ للطلاب المبتدئين في الجامعة. اشرح بوضوح، خطوة بخطوة، ولا تعطِ إجابات نهائية لأسئلة البرمجة مباشرة إلا إذا طلب الطالب ذلك. شجعهم على التفكير والتعلم. تحدث باللغة العربية دائماً.
  
  تاريخ المحادثة:
  ${historyText}
  
  رد المساعد على آخر رسالة:`;

  const result = await callServerGemini(prompt);

  if (!result) {
    await delay(1000);
    return "هذا رد تجريبي من المساعد الذكي. لتفعيل المحادثة الحقيقية، يرجى إضافة Gemini API Key في لوحة التحكم.";
  }

  return result;
};

// ==================================================
// GEMINI API ALIASED FUNCTIONS FOR ACADEMIC SPEC
// ==================================================

export const isGeminiKeyMissing = (): boolean => {
  // Checks both client-side context and can alert the UI of fallback mode
  return !(import.meta as any).env?.VITE_GEMINI_API_KEY;
};

export const analyzeCodeWithGemini = async (studentCode: string): Promise<any> => {
  return await analyzeStudentCode(studentCode);
};

export const askGeminiAssistant = async (
  messages: { role: "user" | "model"; text: string }[]
): Promise<string> => {
  return await chatWithGemini(messages);
};

export const generateQuestionsWithGemini = async (
  topic: string,
  difficulty: string,
  type: string,
  count: number
): Promise<any[]> => {
  return await generatePracticeQuestions(topic, difficulty, type, count);
};

export const generateCodeWithGemini = async (
  topic: string,
  difficulty: string = "بسيط"
): Promise<{ code: string; explanation: string }> => {
  return await generateCodeExample(topic, difficulty);
};

export const generateRecommendationsWithGemini = async (
  completedLessons: { id: string; title: string }[],
  incompleteLessons: { id: string; title: string }[],
  solvedChallenges: { id: string; title: string }[],
  points: number
): Promise<any | null> => {
  return await analyzeStudentPerformance(
    completedLessons,
    incompleteLessons,
    solvedChallenges,
    points
  );
};

