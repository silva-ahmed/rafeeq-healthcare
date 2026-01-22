import { db } from "./db";
import { users, specialists, children, exercises } from "@shared/schema";
import bcrypt from "bcrypt";

async function seed() {
  console.log("🌱 Seeding database...");

  // Create test parent user
  const parentPassword = await bcrypt.hash("parent123", 10);
  const [parent] = await db.insert(users).values({
    email: "parent@rafeeq.sa",
    password: parentPassword,
    fullName: "فاطمة أحمد",
    userType: "parent",
    phone: "0501234567",
  }).returning();
  console.log("✅ Created parent user:", parent.email);

  // Create test specialist user
  const specialistPassword = await bcrypt.hash("specialist123", 10);
  const [specialistUser] = await db.insert(users).values({
    email: "specialist@rafeeq.sa",
    password: specialistPassword,
    fullName: "د. محمد السالم",
    userType: "specialist",
    phone: "0509876543",
  }).returning();
  console.log("✅ Created specialist user:", specialistUser.email);

  // Create specialist profile
  const [specialist] = await db.insert(specialists).values({
    userId: specialistUser.id,
    specialistType: "أخصائي علاج طبيعي",
    licenseNumber: "PT-2024-001",
    bio: "أخصائي علاج طبيعي مع أكثر من 10 سنوات خبرة في علاج الأطفال ذوي الإعاقات الحركية",
    yearsOfExperience: 10,
    rating: 5,
    hourlyRate: 200,
    availableOnline: true,
  }).returning();
  console.log("✅ Created specialist profile");

  // Create second specialist
  const [specialist2User] = await db.insert(users).values({
    email: "dr.sara@rafeeq.sa",
    password: await bcrypt.hash("specialist123", 10),
    fullName: "د. سارة الخالد",
    userType: "specialist",
    phone: "0501112222",
  }).returning();

  const [specialist2] = await db.insert(specialists).values({
    userId: specialist2User.id,
    specialistType: "أخصائي تخاطب",
    licenseNumber: "SP-2024-002",
    bio: "أخصائية تخاطب متخصصة في تطوير مهارات النطق والتواصل",
    yearsOfExperience: 8,
    rating: 5,
    hourlyRate: 180,
    availableOnline: true,
  }).returning();

  // Create third specialist
  const [specialist3User] = await db.insert(users).values({
    email: "dr.omar@rafeeq.sa",
    password: await bcrypt.hash("specialist123", 10),
    fullName: "د. عمر المطيري",
    userType: "specialist",
    phone: "0503334444",
  }).returning();

  const [specialist3] = await db.insert(specialists).values({
    userId: specialist3User.id,
    specialistType: "أخصائي تكامل حسي",
    licenseNumber: "OT-2024-003",
    bio: "أخصائي تكامل حسي ذو خبرة في تحسين المهارات الحسية",
    yearsOfExperience: 7,
    rating: 4,
    hourlyRate: 190,
    availableOnline: true,
  }).returning();
  console.log("✅ Created additional specialists");

  // Create test child
  const [child] = await db.insert(children).values({
    parentId: parent.id,
    name: "أحمد فاطمة",
    dateOfBirth: new Date("2020-05-15"),
    gender: "ذكر",
    diagnosis: "شلل دماغي - نوع تشنجي",
    notes: "يحتاج إلى جلسات علاج طبيعي منتظمة",
  }).returning();
  console.log("✅ Created child profile");

  // Create exercise categories
  const exerciseData = [
    {
      title: "تمرين تقوية عضلات الساقين",
      description: "تمرين لتقوية عضلات الفخذين والساقين لتحسين القدرة على الوقوف والمشي",
      category: "العلاج الطبيعي",
      duration: 15,
      difficulty: "متوسط",
      instructions: ["استلقِ على الظهر", "ارفع الساق اليمنى ببطء", "احتفظ بالوضع لمدة 5 ثواني", "كرر مع الساق الأخرى", "كرر التمرين 10 مرات"],
      targetAreas: ["الساقين", "الفخذين", "عضلات الورك"],
      createdBy: specialist.id,
      isPublic: true,
    },
    {
      title: "تمرين التوازن",
      description: "تمرين لتحسين التوازن والاستقرار أثناء الوقوف",
      category: "العلاج الطبيعي",
      duration: 10,
      difficulty: "سهل",
      instructions: ["قف مستقيماً بدعم", "ارفع قدم واحدة قليلاً", "احتفظ بالتوازن لمدة 10 ثواني", "بدّل القدمين", "كرر 5 مرات لكل قدم"],
      targetAreas: ["التوازن", "عضلات الجذع", "الساقين"],
      createdBy: specialist.id,
      isPublic: true,
    },
    {
      title: "تمرين تحريك الذراعين",
      description: "تمرين لتحسين مرونة ونطاق حركة الذراعين والكتفين",
      category: "العلاج الطبيعي",
      duration: 12,
      difficulty: "سهل",
      instructions: ["اجلس بشكل مريح", "ارفع الذراعين للأمام ببطء", "افتح الذراعين على الجانبين", "ارفع الذراعين لأعلى", "كرر 8 مرات"],
      targetAreas: ["الذراعين", "الكتفين", "عضلات الصدر"],
      createdBy: specialist.id,
      isPublic: true,
    },
    {
      title: "تمرين النطق: أصوات الحروف",
      description: "تمرين لتحسين نطق الحروف الأساسية",
      category: "التخاطب",
      duration: 20,
      difficulty: "سهل",
      instructions: ["اجلس أمام المرآة", "انطق حرف 'ب' ببطء", "لاحظ حركة الشفتين", "كرر الحرف 10 مرات", "انتقل للحرف التالي"],
      targetAreas: ["النطق", "الشفتين", "اللسان"],
      createdBy: specialist2.id,
      isPublic: true,
    },
    {
      title: "تمرين التكامل الحسي: اللمس",
      description: "تمرين لتحسين الاستجابة الحسية من خلال اللمس",
      category: "التكامل الحسي",
      duration: 15,
      difficulty: "سهل",
      instructions: ["استخدم أنسجة مختلفة الملمس", "المس كل نسيج لمدة دقيقة", "صف الإحساس", "كرر مع أنسجة مختلفة"],
      targetAreas: ["الحواس", "اللمس", "الإدراك الحسي"],
      createdBy: specialist3.id,
      isPublic: true,
    },
    {
      title: "تمرين المشي المدعوم",
      description: "تمرين للمشي بمساعدة لتحسين القدرة على التحرك",
      category: "العلاج الطبيعي",
      duration: 20,
      difficulty: "صعب",
      instructions: ["استخدم دعم للمشي", "ابدأ بخطوات قصيرة", "حافظ على الظهر مستقيماً", "زد المسافة تدريجياً"],
      targetAreas: ["المشي", "التوازن", "القوة العضلية"],
      createdBy: specialist.id,
      isPublic: true,
    },
  ];

  await db.insert(exercises).values(exerciseData);
  console.log("✅ Created exercise library");

  console.log("\n🎉 Seeding complete!");
  console.log("\n📝 Test accounts:");
  console.log("   Parent: parent@rafeeq.sa / parent123");
  console.log("   Specialist: specialist@rafeeq.sa / specialist123");
  
  process.exit(0);
}

seed().catch((error) => {
  console.error("❌ Seeding failed:", error);
  process.exit(1);
});
