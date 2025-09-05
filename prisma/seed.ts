import { PrismaClient, UserRole, Goal, ExperienceLevel, Equipment, Language, Gender } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Create admin user
  const adminHash = await bcrypt.hash('admin123', 10)
  const admin = await prisma.user.upsert({
    where: { email: 'admin@agha.com' },
    update: {},
    create: {
      email: 'admin@agha.com',
      password: adminHash,
      name: 'Admin User',
      role: UserRole.ADMIN,
      language: Language.ENGLISH,
      isActive: true,
    },
  })

  // Create coach (Mahmoud Agha)
  const coachHash = await bcrypt.hash('coach123', 10)
  const coach = await prisma.user.upsert({
    where: { email: 'mahmoud@agha.com' },
    update: {},
    create: {
      email: 'mahmoud@agha.com',
      password: coachHash,
      name: 'Mahmoud Agha',
      role: UserRole.COACH,
      language: Language.ARABIC,
      isActive: true,
    },
  })

  // Create developer user (Eslam Metawie)
  const developerHash = await bcrypt.hash('dev123', 10)
  const developer = await prisma.user.upsert({
    where: { email: 'eslam@agha.com' },
    update: {},
    create: {
      email: 'eslam@agha.com',
      password: developerHash,
      name: 'Eslam Metawie',
      role: UserRole.ADMIN,
      language: Language.ENGLISH,
      isActive: true,
    },
  })

  // Create demo member
  const memberHash = await bcrypt.hash('member123', 10)
  const member = await prisma.user.upsert({
    where: { email: 'demo@member.com' },
    update: {},
    create: {
      email: 'demo@member.com',
      password: memberHash,
      name: 'Demo Member',
      role: UserRole.MEMBER,
      language: Language.ENGLISH,
      height: 175,
      weight: 70,
      gender: Gender.MALE,
      goal: Goal.MUSCLE_GAIN,
      experienceLevel: ExperienceLevel.INTERMEDIATE,
      equipment: Equipment.HOME_GYM,
      availableDays: ['monday', 'wednesday', 'friday'],
      preferredFoods: ['chicken', 'rice', 'vegetables', 'fruits'],
      isActive: true,
    },
  })

  // Create demo course
  const course = await prisma.course.upsert({
    where: { id: 'demo-course-1' },
    update: {},
    create: {
      id: 'demo-course-1',
      title: 'Beginner Strength Training',
      description: 'A comprehensive course for building foundational strength and muscle.',
      authorId: coach.id,
      isPublished: true,
      language: Language.ENGLISH,
      tags: ['strength', 'beginner', 'muscle-building'],
    },
  })

  // Create lessons for the course
  await prisma.lesson.createMany({
    data: [
      {
        id: 'lesson-1',
        courseId: course.id,
        title: 'Introduction to Strength Training',
        description: 'Learn the fundamentals of strength training.',
        videoProvider: 'youtube',
        videoId: 'dQw4w9WgXcQ', // Demo video ID
        duration: 15,
        order: 1,
        isPublished: true,
      },
      {
        id: 'lesson-2',
        courseId: course.id,
        title: 'Proper Form and Technique',
        description: 'Master the correct form for basic exercises.',
        videoProvider: 'youtube',
        videoId: 'dQw4w9WgXcQ',
        duration: 20,
        order: 2,
        isPublished: true,
      },
      {
        id: 'lesson-3',
        courseId: course.id,
        title: 'Creating Your First Workout',
        description: 'Design a workout plan that fits your schedule.',
        videoProvider: 'youtube',
        videoId: 'dQw4w9WgXcQ',
        duration: 25,
        order: 3,
        isPublished: true,
      },
    ],
    skipDuplicates: true,
  })

  // Create workout template
  const workoutTemplate = await prisma.workoutTemplate.upsert({
    where: { id: 'workout-template-1' },
    update: {},
    create: {
      id: 'workout-template-1',
      name: 'Home Muscle Building Workout',
      description: 'Perfect for building muscle at home with minimal equipment.',
      goal: Goal.MUSCLE_GAIN,
      experienceLevel: ExperienceLevel.INTERMEDIATE,
      equipment: Equipment.HOME_GYM,
      duration: 45,
      exercises: [
        {
          name: 'Push-ups',
          sets: 3,
          reps: '10-15',
          rest: '60 seconds',
          instructions: 'Keep body straight, lower chest to ground'
        },
        {
          name: 'Squats',
          sets: 3,
          reps: '15-20',
          rest: '60 seconds',
          instructions: 'Lower until thighs parallel to ground'
        },
        {
          name: 'Pull-ups',
          sets: 3,
          reps: '5-10',
          rest: '90 seconds',
          instructions: 'Pull chin over bar with controlled movement'
        },
        {
          name: 'Plank',
          sets: 3,
          reps: '30-60 seconds',
          rest: '60 seconds',
          instructions: 'Keep body straight, engage core'
        }
      ],
      tags: ['muscle-gain', 'home-workout', 'intermediate'],
      isApproved: true,
    },
  })

  // Create nutrition template
  const nutritionTemplate = await prisma.nutritionTemplate.upsert({
    where: { id: 'nutrition-template-1' },
    update: {},
    create: {
      id: 'nutrition-template-1',
      name: 'Muscle Building Nutrition Plan',
      description: 'High protein plan for muscle growth and recovery.',
      goal: Goal.MUSCLE_GAIN,
      calories: 2500,
      protein: 150,
      carbs: 250,
      fat: 100,
      meals: [
        {
          name: 'Breakfast',
          foods: ['oatmeal', 'banana', 'protein powder', 'almonds'],
          calories: 500,
          protein: 25,
          carbs: 60,
          fat: 15
        },
        {
          name: 'Lunch',
          foods: ['chicken breast', 'rice', 'vegetables', 'olive oil'],
          calories: 700,
          protein: 45,
          carbs: 70,
          fat: 20
        },
        {
          name: 'Dinner',
          foods: ['salmon', 'sweet potato', 'broccoli', 'avocado'],
          calories: 650,
          protein: 40,
          carbs: 50,
          fat: 30
        },
        {
          name: 'Snacks',
          foods: ['greek yogurt', 'berries', 'nuts'],
          calories: 350,
          protein: 20,
          carbs: 25,
          fat: 20
        }
      ],
      tags: ['muscle-gain', 'high-protein', 'balanced'],
      isApproved: true,
    },
  })

  // Create member program
  await prisma.memberProgram.upsert({
    where: { id: 'member-program-1' },
    update: {},
    create: {
      id: 'member-program-1',
      userId: member.id,
      courseId: course.id,
      workoutTemplateId: workoutTemplate.id,
      nutritionTemplateId: nutritionTemplate.id,
      isActive: true,
      customNotes: 'Focus on progressive overload and consistency.',
    },
  })

  // Create monthly challenge
  const challenge = await prisma.challenge.upsert({
    where: { id: 'monthly-challenge-1' },
    update: {},
    create: {
      id: 'monthly-challenge-1',
      title: 'September Strength Challenge',
      description: 'Complete 20 workouts this month to earn the Consistent Crusher badge!',
      startDate: new Date('2024-09-01'),
      endDate: new Date('2024-09-30'),
      rules: {
        workoutsRequired: 20,
        minDuration: 30,
        categories: ['strength', 'cardio', 'flexibility']
      },
      rewards: {
        points: 500,
        badges: ['consistent-crusher']
      },
      isActive: true,
    },
  })

  // Create badges
  await prisma.badge.createMany({
    data: [
      {
        id: 'first-workout',
        name: 'First Step',
        description: 'Complete your first workout',
        icon: '🎯',
        category: 'milestone',
        requirements: { workoutsCompleted: 1 }
      },
      {
        id: 'consistent-crusher',
        name: 'Consistent Crusher',
        description: 'Complete 20 workouts in a month',
        icon: '💪',
        category: 'consistency',
        requirements: { workoutsInMonth: 20 }
      },
      {
        id: 'course-complete',
        name: 'Knowledge Seeker',
        description: 'Complete a full course',
        icon: '🎓',
        category: 'education',
        requirements: { coursesCompleted: 1 }
      }
    ],
    skipDuplicates: true,
  })

  // Create AI knowledge base entries
  await prisma.aiKbEntry.createMany({
    data: [
      {
        category: 'nutrition',
        question: 'What can I substitute for chicken in my meal plan?',
        answer: 'You can substitute chicken with other lean proteins like turkey breast, fish (salmon, tuna), tofu, tempeh, or legumes (lentils, chickpeas) depending on your dietary preferences.',
        language: Language.ENGLISH,
        tags: ['substitution', 'protein', 'meal-planning']
      },
      {
        category: 'exercise',
        question: 'What if I don\'t have dumbbells for my workout?',
        answer: 'You can use water bottles, resistance bands, or bodyweight variations. For example, instead of dumbbell curls, try resistance band curls or isometric holds.',
        language: Language.ENGLISH,
        tags: ['equipment', 'substitution', 'home-workout']
      },
      {
        category: 'nutrition',
        question: 'ما هي البدائل للدجاج في خطة وجباتي؟',
        answer: 'يمكنك استبدال الدجاج ببروتينات خالية من الدهون أخرى مثل صدر الديك الرومي أو السمك (السلمون، التونة) أو التوفو أو البقوليات (العدس، الحمص) حسب تفضيلاتك الغذائية.',
        language: Language.ARABIC,
        tags: ['استبدال', 'بروتين', 'تخطيط-وجبات']
      }
    ],
    skipDuplicates: true,
  })

  console.log('Database seeded successfully!')
  console.log('Created users:')
  console.log(`Admin: admin@agha.com / admin123`)
  console.log(`Coach: mahmoud@agha.com / coach123`)
  console.log(`Developer: eslam@agha.com / dev123`)
  console.log(`Member: demo@member.com / member123`)
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })