import { Post } from '@/types/post'
import { MOCK_USERS } from './users'

export const MOCK_POSTS: Post[] = [
  {
    id: '1',
    author: MOCK_USERS[0],
    content:
      '✨ Just dropped my new Glow Serum collection! Made with all-natural ingredients sourced locally. Your skin deserves the best, sis 💆‍♀️ Swipe to see the full range. Link in bio for orders! #AmaraGlow #NaturalBeauty #MadeInNigeria',
    images: [
      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1571781565036-d3f759be73e4?w=600&h=600&fit=crop',
    ],
    likesCount: 842,
    commentsCount: 94,
    sharesCount: 156,
    savesCount: 78,
    isLiked: false,
    isSaved: false,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    tags: ['beauty', 'skincare', 'natural'],
    comments: [
      {
        id: 'c1',
        author: MOCK_USERS[1],
        content: 'This looks absolutely amazing! Already placing my order 🛒',
        likesCount: 24,
        createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: 'c2',
        author: MOCK_USERS[2],
        content: 'Congrats queen! The packaging is so gorgeous 👏',
        likesCount: 18,
        createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
      },
    ],
  },
  {
    id: '2',
    author: MOCK_USERS[1],
    content:
      "New collection drop 🔥 Blending Afrocentric fabrics with contemporary silhouettes. Every piece is limited edition. DM to order or check the marketplace! Which one is your fave? 👗 #ZaraFashion #AfricanFashion #LimitedEdition",
    images: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&h=600&fit=crop',
    ],
    likesCount: 1204,
    commentsCount: 187,
    sharesCount: 342,
    savesCount: 224,
    isLiked: true,
    isSaved: false,
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    tags: ['fashion', 'african', 'design'],
    comments: [
      {
        id: 'c3',
        author: MOCK_USERS[3],
        content: 'The blue one is absolutely stunning! 😍 Definitely getting it',
        likesCount: 45,
        createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
      },
    ],
  },
  {
    id: '3',
    author: MOCK_USERS[2],
    content:
      "Meal prep Sundays are my favorite! 🍽️ Today's menu: Jollof rice, egusi soup, fried plantains, and grilled fish. Wholesome, nutritious, and absolutely delicious. DM for catering inquiries! #ChiomaCooks #NigerianFood #MealPrep",
    images: [
      'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=600&h=600&fit=crop',
    ],
    likesCount: 678,
    commentsCount: 89,
    sharesCount: 234,
    savesCount: 145,
    isLiked: false,
    isSaved: true,
    createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    tags: ['food', 'nigerian', 'catering'],
  },
  {
    id: '4',
    author: MOCK_USERS[3],
    content:
      "Behind the scenes from yesterday's bridal shoot 📸 Every love story deserves to be told beautifully. Honored to capture these precious moments. Swipe to see my favorites! DM to book your session. #NkechiPhoto #BridalPhotography #LoveStory",
    images: [
      'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=600&h=600&fit=crop',
    ],
    likesCount: 2341,
    commentsCount: 312,
    sharesCount: 678,
    savesCount: 445,
    isLiked: true,
    isSaved: true,
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    tags: ['photography', 'bridal', 'wedding'],
  },
  {
    id: '5',
    author: MOCK_USERS[4],
    content:
      "Monday motivation 💪 You don't need to be perfect, you just need to start. Every great journey begins with a single step. Who's starting their fitness journey this week? Drop a 🙋‍♀️ below and let's do this together! #FatimaWellness #FitnessGoals #WomenWhoLift",
    likesCount: 445,
    commentsCount: 167,
    sharesCount: 89,
    savesCount: 56,
    isLiked: false,
    isSaved: false,
    createdAt: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString(),
    tags: ['fitness', 'motivation', 'wellness'],
  },
  {
    id: '6',
    author: MOCK_USERS[5],
    content:
      "New arrivals in the shop! 🌟 Handcrafted sterling silver earrings with natural gemstones. Each piece is one-of-a-kind and made with love. Now available in the marketplace! #AdaezeCrafts #HandmadeJewelry #AfricanJewelry",
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=600&fit=crop',
    ],
    likesCount: 892,
    commentsCount: 134,
    sharesCount: 267,
    savesCount: 312,
    isLiked: false,
    isSaved: false,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    tags: ['jewelry', 'handmade', 'accessories'],
  },
]
