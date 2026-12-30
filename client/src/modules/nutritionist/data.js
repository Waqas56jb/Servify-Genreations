// Seed data — replaced by approved provider profiles from the API later.
// Nutritionists work online, so distanceKm is null.
export const nutritionists = [
  {
    id: 'n1', name: 'Maham Javed', specialty: 'Diabetes Diet', title: 'Clinical Dietitian · Diabetes',
    image: '1573496359142-b8d87734a5a2', gender: 'Female', rating: 4.9, reviewsCount: 287, jobs: 760,
    distanceKm: null, area: 'Online · Lahore', experience: 8, price: 35, responseTime: '~10 min',
    availableToday: true, elderlyCare: true, languages: ['Urdu', 'English'],
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], hours: '10:00 AM – 7:00 PM',
    tags: ['Sugar control', 'Desi meal plans', 'Weekly follow-ups'],
    bio: 'I design simple, desi-friendly meal plans that bring blood sugar under control without giving up the food you love. Plans are shared as easy PDFs for the whole family.',
    education: [
      { degree: 'BS Human Nutrition & Dietetics', school: 'University of Veterinary & Animal Sciences', year: 2015 },
      { degree: 'MPhil Clinical Nutrition', school: 'University of Lahore', year: 2018 },
    ],
  },
  {
    id: 'n2', name: 'Dr. Zara Ahmed', specialty: 'Senior Nutrition', title: 'Senior Nutrition Consultant',
    image: '1580489944761-15a19d654956', gender: 'Female', rating: 4.9, reviewsCount: 214, jobs: 540,
    distanceKm: null, area: 'Online · Islamabad', experience: 12, price: 40, responseTime: '~15 min',
    availableToday: true, elderlyCare: true, languages: ['Urdu', 'English'],
    days: ['Mon', 'Wed', 'Thu', 'Sat'], hours: '9:00 AM – 3:00 PM',
    tags: ['Soft diets', 'Bone & muscle health', 'Appetite loss'],
    bio: 'Nutrition for older adults — soft and easy-to-chew diets, keeping muscles and bones strong, and meals that work alongside daily medicines.',
    education: [
      { degree: 'BSc Food & Nutrition', school: 'Allama Iqbal Open University', year: 2010 },
      { degree: 'PhD Human Nutrition', school: 'University of Agriculture Faisalabad', year: 2017 },
    ],
  },
  {
    id: 'n3', name: 'Fatima Hassan', specialty: 'Weight Management', title: 'Weight Loss Nutritionist',
    image: '1494790108377-be9c29b29330', gender: 'Female', rating: 4.8, reviewsCount: 332, jobs: 910,
    distanceKm: null, area: 'Online · Karachi', experience: 6, price: 30, responseTime: '~5 min',
    availableToday: true, elderlyCare: false, languages: ['Urdu', 'English'],
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], hours: '11:00 AM – 9:00 PM',
    tags: ['Healthy weight loss', 'No crash diets', 'WhatsApp check-ins'],
    bio: 'Realistic weight-loss plans with no crash diets. Weekly check-ins keep you on track, and every plan fits your routine and budget.',
    education: [
      { degree: 'BS Nutrition Sciences', school: 'Aga Khan University', year: 2018 },
    ],
  },
  {
    id: 'n4', name: 'Amara Okafor', specialty: 'Sports Nutrition', title: 'Sports & Fitness Nutritionist',
    image: '1531123897727-8f129e1688ce', gender: 'Female', rating: 4.7, reviewsCount: 121, jobs: 300,
    distanceKm: null, area: 'Online · International', experience: 7, price: 45, responseTime: '~30 min',
    availableToday: false, elderlyCare: false, languages: ['English'],
    days: ['Tue', 'Thu', 'Sat', 'Sun'], hours: '2:00 PM – 10:00 PM',
    tags: ['Muscle gain', 'Active ageing', 'Supplements advice'],
    bio: 'Nutrition for active people of every age — muscle gain, energy and recovery, including gentle "active ageing" plans for seniors who walk or exercise.',
    education: [
      { degree: 'BSc Sports Science', school: 'University of Lagos', year: 2014 },
      { degree: 'MSc Sports Nutrition', school: 'Loughborough University', year: 2017 },
    ],
  },
  {
    id: 'n5', name: 'Omar Siddiq', specialty: 'Heart Health', title: 'Cardiac Dietitian',
    image: '1560250097-0b93528c311a', gender: 'Male', rating: 4.8, reviewsCount: 156, jobs: 410,
    distanceKm: null, area: 'Online · Lahore', experience: 11, price: 50, responseTime: '~20 min',
    availableToday: true, elderlyCare: true, languages: ['Urdu', 'English'],
    days: ['Mon', 'Tue', 'Thu', 'Fri'], hours: '5:00 PM – 10:00 PM',
    tags: ['Low cholesterol', 'Low salt', 'After heart surgery'],
    bio: 'Heart-healthy eating plans for high cholesterol, high blood pressure and recovery after heart surgery — practical swaps that keep meals tasty.',
    education: [
      { degree: 'BS Human Nutrition', school: 'Government College University', year: 2012 },
      { degree: 'MSc Clinical Nutrition', school: 'University of Health Sciences', year: 2015 },
    ],
  },
  {
    id: 'n6', name: 'Iqra Shah', specialty: "Women's Health", title: "Women's Health Nutritionist",
    image: '1544005313-94ddf0286df2', gender: 'Female', rating: 4.8, reviewsCount: 178, jobs: 450,
    distanceKm: null, area: 'Online · Rawalpindi', experience: 5, price: 30, responseTime: '~10 min',
    availableToday: true, elderlyCare: false, languages: ['Urdu', 'English'],
    days: ['Mon', 'Wed', 'Fri', 'Sat'], hours: '10:00 AM – 6:00 PM',
    tags: ['PCOS', 'Pregnancy nutrition', 'Menopause'],
    bio: 'Nutrition support for PCOS, pregnancy, breastfeeding and menopause — gentle, evidence-based plans for every stage of life.',
    education: [
      { degree: 'BS Nutrition & Dietetics', school: 'Riphah International University', year: 2019 },
    ],
  },
]
