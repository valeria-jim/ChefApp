# Chef Claude 👨‍🍳

A React-based recipe recommendation app that suggests recipes based on the ingredients you have on hand. Built as part of my React learning journey at the University of North Georgia.

## Features

- Input ingredients you currently have
- Get AI-powered recipe recommendations from Claude
- Clean, intuitive interface
- Real-time recipe suggestions

## Technologies Used

- React
- Vite
- Anthropic Claude API
- React Markdown for recipe display

## Setup

1. Clone the repository:
```bash
git clone https://github.com/valeria-jim/ChefClaude.git
cd ChefClaude
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory based on `.env.example`:
```bash
cp .env.example .env
```

4. Add your Anthropic API key to the `.env` file:
```
VITE_ANTHROPIC_API_KEY=your_api_key_here
```

5. Run the development server:
```bash
npm run dev
```

6. Open your browser and navigate to `http://localhost:5173`

## Usage

1. Enter the ingredients you have available in the input field
2. Click to add each ingredient to your list
3. Click "Get a recipe" to receive AI-generated recipe suggestions
4. Follow the recipe instructions provided by Chef Claude!


## Learning!

This project helped me practice:
- React component architecture
- Props and state management
- API integration
- Handling user input and form submissions
- Conditional rendering
- Working with external libraries (react-markdown)

## Future Enhancements?

- [ ] Add dietary restriction filters
- [ ] Save favorite recipes
- [ ] Ingredient quantity specifications
- [ ] Recipe difficulty levels
- [ ] Cooking time estimates

## License

This project is open source and available for educational purposes.