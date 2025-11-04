# برّة السلفة - Barrah Alsalfah

A fun social deduction game built with Next.js, TypeScript, and Tailwind CSS.

## 🎮 About the Game

Barrah Alsalfah is an Arabic social deduction game where players try to figure out who among them doesn't know the topic of discussion. Perfect for gatherings with friends and family!

### How to Play

1. **Choose a Category**: Select from various categories like animals, countries, professions, sports, food, and more
2. **Set Up Players**: Enter 3-8 player names
3. **Receive Roles**: Each player privately sees their role:
   - **Informed (مُطّلع)**: Knows the topic and must find the clueless player
   - **Clueless (في الظلام)**: Doesn't know the topic and must figure it out without being caught
4. **Question Rounds**: Players take turns asking each other questions about the topic
5. **Win**: 
   - Informed players win by correctly identifying the clueless player
   - The clueless player wins by figuring out the topic

## ✨ Features

- 🌍 **10 Categories** with 20+ topics each
- 📱 **Mobile-First Design** - Optimized for phone usage
- 🔒 **Privacy Screens** - Prevents players from seeing each other's roles
- 💾 **Auto-Save** - Game state saved to localStorage
- 🎨 **Beautiful UI** - Gradient backgrounds and smooth animations
- 🌐 **Bilingual** - Arabic and English support
- ⚡ **No Backend** - Fully client-side, easy to deploy

## 📦 Installation & Running

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to play the game.

## 🚀 Deploy on Vercel

This project is ready to deploy on Vercel:

1. Push your code to GitHub
2. Import the repository in Vercel
3. Deploy (no configuration needed!)

Or use the Vercel CLI:

```bash
npm install -g vercel
vercel
```

## 🎯 Game Categories

1. **Animals (حيوانات)** - 20 different animals
2. **Countries (دول)** - 30+ countries
3. **Professions (مهن)** - 24 different jobs
4. **Sports (رياضات)** - 20 sports
5. **Food (أطعمة)** - 22 dishes
6. **Movies (أفلام)** - 18 famous movies
7. **Famous People (مشاهير)** - 20 celebrities
8. **Hobbies (هوايات)** - 19 hobbies
9. **Places (أماكن)** - 24 locations
10. **Objects (أشياء)** - 24 everyday items

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Font**: Cairo (supports Arabic)
- **State Management**: React Context API
- **Storage**: localStorage

## 📱 Screen Flow

```
Category Selection
      ↓
Player Setup (3-8 players)
      ↓
Role Distribution (one by one)
      ↓
Question Rounds
      ↓
Game End (reveal results)
```

## 🎨 Project Structure

```
sal/
├── app/
│   ├── layout.tsx          # Root layout with GameProvider
│   ├── page.tsx            # Main game page with phase routing
│   └── globals.css         # Global styles
├── components/
│   ├── Button.tsx          # Reusable button component
│   ├── Card.tsx            # Reusable card component
│   ├── CategorySelection.tsx
│   ├── PlayerSetup.tsx
│   ├── RoleDistribution.tsx
│   ├── GamePlay.tsx
│   └── GameEnd.tsx
├── context/
│   └── GameContext.tsx     # Game state management
├── data/
│   └── categories.ts       # All game categories and topics
├── types/
│   └── game.ts            # TypeScript interfaces
└── utils/
    ├── gameLogic.ts       # Core game logic functions
    └── storage.ts         # localStorage utilities
```

## 🔧 Configuration

The game works out of the box, but you can customize:

- **Categories**: Edit `data/categories.ts` to add/remove categories or topics
- **Player Range**: Modify min/max players in `components/PlayerSetup.tsx`
- **Colors**: Customize the gradient colors in `app/page.tsx` and component files

## 🎉 Enjoy the Game!

Have fun playing Barrah Alsalfah with your friends and family!

---

Made with ❤️ for social gatherings and fun times
